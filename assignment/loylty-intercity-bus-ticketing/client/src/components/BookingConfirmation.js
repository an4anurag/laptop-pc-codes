import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { getBooking } from '../services/api';
import './BookingConfirmation.css';

function BookingConfirmation() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBooking();
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      const data = await getBooking(bookingId);
      setBooking(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load booking details');
      console.error('Booking fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading booking details...</p>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="error-container">
        <p className="error-message">{error || 'Booking not found'}</p>
        <button onClick={() => navigate('/')} className="back-btn">
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="booking-confirmation">
      <div className="confirmation-header">
        <div className="success-icon">✓</div>
        <h2>Booking Confirmed!</h2>
        <p>Your booking has been successfully confirmed.</p>
      </div>

      <div className="booking-details-card">
        <h3>Booking Details</h3>
        
        <div className="detail-section">
          <div className="detail-row">
            <span className="label">Booking ID:</span>
            <span className="value">{booking.id}</span>
          </div>
          <div className="detail-row">
            <span className="label">Status:</span>
            <span className="value status-confirmed">{booking.booking_status}</span>
          </div>
        </div>

        <div className="detail-section">
          <h4>Journey Information</h4>
          <div className="detail-row">
            <span className="label">Route:</span>
            <span className="value">{booking.origin} → {booking.destination}</span>
          </div>
          <div className="detail-row">
            <span className="label">Boarding Point:</span>
            <span className="value">{booking.boarding_point}</span>
          </div>
          <div className="detail-row">
            <span className="label">Dropping Point:</span>
            <span className="value">{booking.dropping_point}</span>
          </div>
          <div className="detail-row">
            <span className="label">Departure:</span>
            <span className="value">
              {format(new Date(booking.departure_time), 'MMM dd, yyyy hh:mm a')}
            </span>
          </div>
          <div className="detail-row">
            <span className="label">Bus:</span>
            <span className="value">{booking.bus_name}</span>
          </div>
          <div className="detail-row">
            <span className="label">Seat Number:</span>
            <span className="value seat-number">Seat {booking.seat_number}</span>
          </div>
        </div>

        <div className="detail-section">
          <h4>Passenger Information</h4>
          <div className="detail-row">
            <span className="label">Name:</span>
            <span className="value">{booking.passenger_name}</span>
          </div>
          <div className="detail-row">
            <span className="label">Email:</span>
            <span className="value">{booking.passenger_email}</span>
          </div>
          <div className="detail-row">
            <span className="label">Phone:</span>
            <span className="value">{booking.passenger_phone}</span>
          </div>
        </div>

        <div className="detail-section fare-section">
          <div className="detail-row">
            <span className="label">Total Fare:</span>
            <span className="value fare-amount">₹{booking.fare_amount}</span>
          </div>
        </div>
      </div>

      <div className="action-buttons">
        <button onClick={() => window.print()} className="print-btn">
          Print Ticket
        </button>
        <button onClick={() => navigate('/')} className="home-btn">
          Book Another Ticket
        </button>
      </div>
    </div>
  );
}

export default BookingConfirmation;



