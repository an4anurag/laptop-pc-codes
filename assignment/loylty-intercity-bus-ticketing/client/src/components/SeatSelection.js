import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { getSeatAvailability, createBooking } from '../services/api';
import './SeatSelection.css';

function SeatSelection() {
  const { scheduleId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [seatAvailability, setSeatAvailability] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState('');
  const [passengerData, setPassengerData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const boardingPoint = searchParams.get('boarding') || '';
  const droppingPoint = searchParams.get('dropping') || '';

  useEffect(() => {
    if (boardingPoint && droppingPoint) {
      fetchSeatAvailability();
    }
  }, [scheduleId, boardingPoint, droppingPoint]);

  const fetchSeatAvailability = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getSeatAvailability(scheduleId, boardingPoint, droppingPoint);
      setSeatAvailability(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load seat availability');
      console.error('Seat availability error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSeatClick = (seat) => {
    if (!seat.available) {
      alert('This seat is not available for the selected segment');
      return;
    }
    setSelectedSeat(seat.seat_number);
  };

  const handleInputChange = (e) => {
    setPassengerData({
      ...passengerData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');

    if (!selectedSeat) {
      setError('Please select a seat');
      return;
    }

    if (!passengerData.name || !passengerData.email || !passengerData.phone) {
      setError('Please fill in all passenger details');
      return;
    }

    setBooking(true);
    try {
      const bookingData = {
        schedule_id: parseInt(scheduleId),
        seat_number: selectedSeat,
        boarding_point: boardingPoint,
        dropping_point: droppingPoint,
        passenger_name: passengerData.name,
        passenger_email: passengerData.email,
        passenger_phone: passengerData.phone,
      };

      const result = await createBooking(bookingData);
      navigate(`/booking/${result.booking.id}`);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.response?.data?.error || 'Booking failed';
      setError(errorMessage);
      
      // If seat conflict, refresh availability
      if (err.response?.status === 409) {
        setTimeout(() => {
          fetchSeatAvailability();
          setSelectedSeat(null);
        }, 1000);
      }
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading seat availability...</p>
      </div>
    );
  }

  if (error && !seatAvailability) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={() => navigate(-1)} className="back-btn">
          Go Back
        </button>
      </div>
    );
  }

  if (!seatAvailability) {
    return null;
  }

  const renderSeatGrid = () => {
    const seats = seatAvailability.seat_availability;
    const rows = [];
    const seatsPerRow = 4;

    for (let i = 0; i < seats.length; i += seatsPerRow) {
      const rowSeats = seats.slice(i, i + seatsPerRow);
      rows.push(
        <div key={i} className="seat-row">
          <span className="row-number">{Math.floor(i / seatsPerRow) + 1}</span>
          {rowSeats.map((seat) => (
            <button
              key={seat.seat_number}
              className={`seat ${seat.available ? 'available' : 'occupied'} ${
                selectedSeat === seat.seat_number ? 'selected' : ''
              }`}
              onClick={() => handleSeatClick(seat)}
              disabled={!seat.available}
              title={seat.available ? `Seat ${seat.seat_number}` : 'Not available'}
            >
              {seat.seat_number}
            </button>
          ))}
          {i === 0 && <span className="driver-indicator">🚌</span>}
        </div>
      );
    }

    return rows;
  };

  return (
    <div className="seat-selection">
      <div className="selection-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          ← Back
        </button>
        <h2>Select Your Seat</h2>
        <div className="segment-info">
          <span>{boardingPoint} → {droppingPoint}</span>
        </div>
      </div>

      <div className="seat-map-container">
        <div className="seat-legend">
          <div className="legend-item">
            <div className="legend-seat available"></div>
            <span>Available</span>
          </div>
          <div className="legend-item">
            <div className="legend-seat occupied"></div>
            <span>Occupied</span>
          </div>
          <div className="legend-item">
            <div className="legend-seat selected"></div>
            <span>Selected</span>
          </div>
        </div>

        <div className="seat-map">
          {renderSeatGrid()}
        </div>
      </div>

      <div className="booking-form-container">
        <form onSubmit={handleBooking} className="booking-form">
          <h3>Passenger Details</h3>
          
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={passengerData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={passengerData.email}
              onChange={handleInputChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={passengerData.phone}
              onChange={handleInputChange}
              required
              placeholder="Enter your phone number"
            />
          </div>

          <div className="selected-seat-info">
            {selectedSeat && (
              <p>Selected Seat: <strong>Seat {selectedSeat}</strong></p>
            )}
          </div>

          <button
            type="submit"
            className="book-btn"
            disabled={!selectedSeat || booking}
          >
            {booking ? 'Processing...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SeatSelection;



