const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');
const { body, validationResult } = require('express-validator');

// Get seat availability for a schedule with segment booking check
router.get('/availability/:scheduleId', async (req, res) => {
  try {
    const { scheduleId } = req.params;
    const { boardingPoint, droppingPoint } = req.query;

    if (!boardingPoint || !droppingPoint) {
      return res.status(400).json({ 
        error: 'boardingPoint and droppingPoint are required' 
      });
    }

    // Get bus total seats
    const scheduleQuery = `
      SELECT bs.*, b.total_seats
      FROM bus_schedules bs
      INNER JOIN buses b ON bs.bus_id = b.id
      WHERE bs.id = $1
    `;
    const scheduleResult = await pool.query(scheduleQuery, [scheduleId]);

    if (scheduleResult.rows.length === 0) {
      return res.status(404).json({ error: 'Schedule not found' });
    }

    const totalSeats = scheduleResult.rows[0].total_seats;

    // Get all bookings for this schedule
    const bookingsQuery = `
      SELECT seat_number, boarding_point, dropping_point
      FROM bookings
      WHERE schedule_id = $1 AND booking_status = 'confirmed'
    `;
    const bookings = await pool.query(bookingsQuery, [scheduleId]);

    // Check availability for each seat
    const seatAvailability = [];
    for (let seatNum = 1; seatNum <= totalSeats; seatNum++) {
      let isAvailable = true;
      const conflictingBookings = [];

      // Check if this seat has any conflicting bookings for the requested segment
      for (const booking of bookings.rows) {
        if (booking.seat_number === seatNum) {
          // Check if segments overlap
          const bookingStart = booking.boarding_point;
          const bookingEnd = booking.dropping_point;
          
          // Simple string comparison - in real app, you'd use route order/sequence
          // For now, we'll check if segments overlap
          if (
            (bookingStart <= boardingPoint && bookingEnd > boardingPoint) ||
            (bookingStart < droppingPoint && bookingEnd >= droppingPoint) ||
            (bookingStart >= boardingPoint && bookingEnd <= droppingPoint) ||
            (bookingStart <= boardingPoint && bookingEnd >= droppingPoint)
          ) {
            isAvailable = false;
            conflictingBookings.push(booking);
          }
        }
      }

      seatAvailability.push({
        seat_number: seatNum,
        available: isAvailable,
        conflicting_bookings: conflictingBookings
      });
    }

    res.json({
      schedule_id: scheduleId,
      total_seats: totalSeats,
      boarding_point: boardingPoint,
      dropping_point: droppingPoint,
      seat_availability: seatAvailability
    });
  } catch (error) {
    console.error('Error checking availability:', error);
    res.status(500).json({ error: 'Failed to check availability', message: error.message });
  }
});

// Create booking with transaction and lock
router.post('/',
  [
    body('schedule_id').isInt().withMessage('Schedule ID is required'),
    body('passenger_name').trim().notEmpty().withMessage('Passenger name is required'),
    body('passenger_email').isEmail().withMessage('Valid email is required'),
    body('passenger_phone').trim().notEmpty().withMessage('Phone number is required'),
    body('seat_number').isInt({ min: 1, max: 52 }).withMessage('Valid seat number is required'),
    body('boarding_point').trim().notEmpty().withMessage('Boarding point is required'),
    body('dropping_point').trim().notEmpty().withMessage('Dropping point is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');

      const {
        schedule_id,
        passenger_name,
        passenger_email,
        passenger_phone,
        seat_number,
        boarding_point,
        dropping_point
      } = req.body;

      // Lock the schedule row to prevent concurrent bookings
      const scheduleLock = await client.query(
        'SELECT * FROM bus_schedules WHERE id = $1 FOR UPDATE',
        [schedule_id]
      );

      if (scheduleLock.rows.length === 0) {
        await client.query('ROLLBACK');
        return res.status(404).json({ error: 'Schedule not found' });
      }

      // Check seat availability using the function
      const availabilityCheck = await client.query(
        `SELECT check_seat_availability($1, $2, $3, $4) as available`,
        [schedule_id, seat_number, boarding_point, dropping_point]
      );

      if (!availabilityCheck.rows[0].available) {
        await client.query('ROLLBACK');
        return res.status(409).json({ 
          error: 'Seat not available for the selected segment',
          message: 'Another passenger has already booked this seat for an overlapping segment'
        });
      }

      // Double-check with explicit query (additional safety)
      const existingBooking = await client.query(
        `SELECT * FROM bookings 
         WHERE schedule_id = $1 
           AND seat_number = $2 
           AND booking_status = 'confirmed'
           AND (
             (boarding_point <= $3 AND dropping_point > $3)
             OR (boarding_point < $4 AND dropping_point >= $4)
             OR (boarding_point >= $3 AND dropping_point <= $4)
             OR (boarding_point <= $3 AND dropping_point >= $4)
           )`,
        [schedule_id, seat_number, boarding_point, dropping_point]
      );

      if (existingBooking.rows.length > 0) {
        await client.query('ROLLBACK');
        return res.status(409).json({ 
          error: 'Seat not available',
          message: 'This seat has been booked by another passenger for an overlapping segment. Please select a different seat.'
        });
      }

      // Get fare amount (simplified - in real app, calculate based on segment distance)
      const fareAmount = scheduleLock.rows[0].base_fare;

      // Create booking
      const bookingResult = await client.query(
        `INSERT INTO bookings (
          schedule_id, passenger_name, passenger_email, passenger_phone,
          seat_number, boarding_point, dropping_point, fare_amount, booking_status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'confirmed')
        RETURNING *`,
        [
          schedule_id,
          passenger_name,
          passenger_email,
          passenger_phone,
          seat_number,
          boarding_point,
          dropping_point,
          fareAmount
        ]
      );

      await client.query('COMMIT');

      res.status(201).json({
        success: true,
        booking: bookingResult.rows[0],
        message: 'Booking confirmed successfully'
      });

    } catch (error) {
      await client.query('ROLLBACK');
      console.error('Error creating booking:', error);
      
      // Handle unique constraint violation
      if (error.code === '23505') {
        return res.status(409).json({ 
          error: 'Booking conflict',
          message: 'This seat has been booked by another passenger. Please select a different seat.'
        });
      }
      
      res.status(500).json({ 
        error: 'Failed to create booking',
        message: error.message 
      });
    } finally {
      client.release();
    }
  }
);

// Get booking by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT b.*, bs.departure_time, r.origin, r.destination, bus.name as bus_name
       FROM bookings b
       INNER JOIN bus_schedules bs ON b.schedule_id = bs.id
       INNER JOIN routes r ON bs.route_id = r.id
       INNER JOIN buses bus ON bs.bus_id = bus.id
       WHERE b.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
});

// Get all bookings
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT b.*, bs.departure_time, r.origin, r.destination, bus.name as bus_name
       FROM bookings b
       INNER JOIN bus_schedules bs ON b.schedule_id = bs.id
       INNER JOIN routes r ON bs.route_id = r.id
       INNER JOIN buses bus ON bs.bus_id = bus.id
       ORDER BY b.booking_date DESC
       LIMIT 100`
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

module.exports = router;



