const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Get all routes
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM routes ORDER BY origin, destination');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching routes:', error);
    res.status(500).json({ error: 'Failed to fetch routes' });
  }
});

// Search buses by route and date
router.get('/search', async (req, res) => {
  try {
    const { origin, destination, date } = req.query;

    if (!origin || !destination || !date) {
      return res.status(400).json({ 
        error: 'Missing required parameters: origin, destination, date' 
      });
    }

    // Find direct routes
    const routeQuery = `
      SELECT r.*, 
             bs.id as schedule_id,
             bs.departure_time,
             bs.base_fare,
             b.id as bus_id,
             b.name as bus_name,
             b.type as bus_type,
             b.total_seats
      FROM routes r
      INNER JOIN bus_schedules bs ON r.id = bs.route_id
      INNER JOIN buses b ON bs.bus_id = b.id
      WHERE r.origin = $1 AND r.destination = $2
        AND DATE(bs.departure_time) = $3
      ORDER BY bs.departure_time
    `;

    const result = await pool.query(routeQuery, [origin, destination, date]);

    // For each schedule, get seat availability
    const schedulesWithAvailability = await Promise.all(
      result.rows.map(async (schedule) => {
        // Get all bookings for this schedule
        const bookingsQuery = `
          SELECT seat_number, boarding_point, dropping_point
          FROM bookings
          WHERE schedule_id = $1 AND booking_status = 'confirmed'
        `;
        const bookings = await pool.query(bookingsQuery, [schedule.schedule_id]);
        
        return {
          ...schedule,
          bookings: bookings.rows,
          available_seats: schedule.total_seats - bookings.rows.length
        };
      })
    );

    res.json(schedulesWithAvailability);
  } catch (error) {
    console.error('Error searching routes:', error);
    res.status(500).json({ error: 'Failed to search routes', message: error.message });
  }
});

// Get route by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM routes WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Route not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching route:', error);
    res.status(500).json({ error: 'Failed to fetch route' });
  }
});

module.exports = router;



