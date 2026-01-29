import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { 
  getTripById, 
  getSeatAvailability, 
  lockSeat, 
  unlockSeat, 
  calculateFare, 
  createBooking,
  processPayment,
  downloadTicket
} from '../services/api';
import { decodeTripId } from '../utils/tripIdEncoder';
import './Booking.css';

function Booking() {
  const { source: sourceParam, destination: destinationParam, date, tripId: encodedTripId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Decode URL parameters
  const source = sourceParam ? decodeURIComponent(sourceParam) : '';
  const destination = destinationParam ? decodeURIComponent(destinationParam) : '';
  const tripId = encodedTripId ? decodeTripId(encodedTripId) : '';
  const [sessionId] = useState(() => uuidv4()); // Generate session ID for anonymous users
  
  const [trip, setTrip] = useState(null);
  const [stops, setStops] = useState([]);
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [fromStop, setFromStop] = useState('');
  const [toStop, setToStop] = useState('');
  const [lockInfo, setLockInfo] = useState(null);
  const [fare, setFare] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookingStep, setBookingStep] = useState('select'); // select, passenger, confirm
  
  // Passenger details
  const [passengerName, setPassengerName] = useState('');
  const [passengerEmail, setPassengerEmail] = useState('');
  const [passengerPhone, setPassengerPhone] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingId, setBookingId] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState('pending'); // pending, processing, completed, failed
  const [ticketNumber, setTicketNumber] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card'); // card, upi, wallet

  useEffect(() => {
    loadTripDetails();
  }, [tripId]);

  useEffect(() => {
    if (fromStop && toStop && fromStop !== toStop) {
      loadSeatAvailability();
    }
  }, [tripId, fromStop, toStop]);

  const loadTripDetails = async () => {
    try {
      setLoading(true);
      const response = await getTripById(tripId);
      setTrip(response.data);
      setStops(response.data.stops || []);
      
      // Set default stops (first and last)
      if (response.data.stops && response.data.stops.length > 0) {
        setFromStop(response.data.stops[0].stop_id);
        setToStop(response.data.stops[response.data.stops.length - 1].stop_id);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load trip details');
    } finally {
      setLoading(false);
    }
  };

  const loadSeatAvailability = async () => {
    try {
      const response = await getSeatAvailability(tripId, fromStop, toStop);
      // Debug: Log seat statuses
      console.log('Seat availability response:', response.data);
      response.data.forEach(seat => {
        if (seat.seat_id === '85a6bf6d-cf56-4b75-a4b4-15821913acce') {
          console.log('Problematic seat:', seat);
        }
      });
      setSeats(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load seat availability');
    }
  };

  const handleSeatClick = async (seat) => {
    if (seat.status !== 'available') {
      return;
    }

    try {
      setError('');
      
      // Just select the seat and calculate fare - no locking yet
      setSelectedSeat(seat);

      // Calculate fare
      const fareResponse = await calculateFare(tripId, seat.seat_id, fromStop, toStop);
      setFare(fareResponse.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to calculate fare');
      setSelectedSeat(null);
    }
  };

  const handleProceedToPassenger = async () => {
    if (!selectedSeat) {
      setError('Please select a seat first');
      return;
    }

    try {
      setError('');
      setLoading(true);

      // Release previous lock if exists (from a different seat)
      if (lockInfo && lockInfo.seatId !== selectedSeat.seat_id) {
        try {
          await unlockSeat(lockInfo.lockId, null, sessionId);
        } catch (e) {
          // Ignore errors when releasing old lock
        }
      }

      // Lock the seat when proceeding to passenger details (5 minutes)
      const lockResponse = await lockSeat(tripId, selectedSeat.seat_id, null, sessionId);
      console.log('Seat locked:', lockResponse.data);
      setLockInfo({
        lockId: lockResponse.data.lockId,
        expiresAt: lockResponse.data.expiresAt,
        seatId: selectedSeat.seat_id
      });

      setBookingStep('passenger');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to lock seat. Please try again.');
      // Don't proceed if lock fails
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!passengerName || !passengerPhone) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const bookingResponse = await createBooking({
        tripId,
        seatId: selectedSeat.seat_id,
        lockId: lockInfo.lockId,
        passengerName,
        passengerEmail: passengerEmail || null,
        passengerPhone,
        fromStopId: fromStop,
        toStopId: toStop
      });

      const booking = bookingResponse.data.booking;
      setBookingId(booking.bookingId);
      setPaymentStatus(booking.paymentStatus || 'pending');
      setBookingStep('payment');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  const getSeatStatusClass = (status) => {
    // Normalize status to lowercase for comparison
    const normalizedStatus = (status || '').toLowerCase();
    switch (normalizedStatus) {
      case 'available':
        return 'seat-available';
      case 'locked':
        return 'seat-locked';
      case 'booked':
        return 'seat-booked';
      default:
        console.warn('Unknown seat status:', status);
        return 'seat-available'; // Default to available if status is unknown
    }
  };

  const handlePayment = async () => {
    if (!bookingId) {
      setError('Booking ID not found');
      return;
    }

    try {
      setPaymentStatus('processing');
      setError('');

      const paymentResponse = await processPayment(bookingId, paymentMethod);
      
      if (paymentResponse.data.status === 'completed') {
        setPaymentStatus('completed');
        setTicketNumber(paymentResponse.data.ticketNumber);
        setBookingSuccess(true);
        setBookingStep('confirm');
      } else {
        setPaymentStatus('failed');
        setError('Payment failed. Please try again.');
      }
    } catch (err) {
      setPaymentStatus('failed');
      setError(err.response?.data?.error || 'Payment processing failed');
    }
  };

  const handleDownloadTicket = async () => {
    if (!bookingId) {
      setError('Booking ID not found');
      return;
    }

    try {
      setLoading(true);
      const response = await downloadTicket(bookingId);
      
      // Create blob and download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `ticket-${bookingId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to download ticket');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    const [hours, minutes] = timeStr.split(':');
    return `${hours}:${minutes}`;
  };

  if (loading && !trip) {
    return <div className="loading">Loading trip details...</div>;
  }

  if (!trip) {
    return <div className="error">Trip not found</div>;
  }

  if (bookingStep === 'payment') {
    return (
      <div className="booking-payment">
        <div className="container">
          <div className="payment-card card">
            <h2>Complete Payment</h2>
            
            {paymentStatus === 'pending' && (
              <>
                <div className="payment-summary">
                  <h3>Payment Summary</h3>
                  <div className="summary-item">
                    <span>Booking ID:</span>
                    <span>{bookingId}</span>
                  </div>
                  <div className="summary-item">
                    <span>Passenger:</span>
                    <span>{passengerName}</span>
                  </div>
                  <div className="summary-item">
                    <span>Seat:</span>
                    <span>{selectedSeat?.seat_number} ({selectedSeat?.seat_type})</span>
                  </div>
                  <div className="summary-item total">
                    <span>Total Amount:</span>
                    <span>₹{fare?.fare || 0}</span>
                  </div>
                </div>

                <div className="payment-method">
                  <h3>Select Payment Method</h3>
                  <div className="payment-options">
                    <label className={`payment-option ${paymentMethod === 'card' ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <span>💳 Credit/Debit Card</span>
                    </label>
                    <label className={`payment-option ${paymentMethod === 'upi' ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={paymentMethod === 'upi'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <span>📱 UPI</span>
                    </label>
                    <label className={`payment-option ${paymentMethod === 'wallet' ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="wallet"
                        checked={paymentMethod === 'wallet'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <span>💰 Wallet</span>
                    </label>
                  </div>
                </div>

                {error && <div className="error">{error}</div>}

                <div className="payment-actions">
                  <button 
                    className="btn btn-secondary"
                    onClick={() => setBookingStep('passenger')}
                  >
                    Back
                  </button>
                  <button 
                    className="btn btn-success"
                    onClick={handlePayment}
                    disabled={loading}
                  >
                    Pay ₹{fare?.fare || 0}
                  </button>
                </div>
              </>
            )}

            {paymentStatus === 'processing' && (
              <div className="payment-processing">
                <div className="spinner"></div>
                <p>Processing your payment...</p>
                <p className="note">Please do not refresh the page</p>
              </div>
            )}

            {paymentStatus === 'failed' && (
              <>
                <div className="payment-failed">
                  <h3>❌ Payment Failed</h3>
                  <p>{error || 'Payment could not be processed. Please try again.'}</p>
                </div>
                <div className="payment-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={handlePayment}
                  >
                    Retry Payment
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (bookingSuccess && paymentStatus === 'completed') {
    return (
      <div className="booking-success">
        <div className="container">
          <div className="success-card">
            <h1>✅ Payment Successful!</h1>
            <p>Your booking has been confirmed and payment is complete.</p>
            
            <div className="booking-details">
              <div className="detail-item">
                <strong>Booking ID:</strong> {bookingId}
              </div>
              {ticketNumber && (
                <div className="detail-item">
                  <strong>Ticket Number:</strong> {ticketNumber}
                </div>
              )}
              <div className="detail-item">
                <strong>Passenger:</strong> {passengerName}
              </div>
              <div className="detail-item">
                <strong>Amount Paid:</strong> ₹{fare?.fare || 0}
              </div>
            </div>

            <div className="success-actions">
              <button 
                className="btn btn-primary"
                onClick={handleDownloadTicket}
                disabled={loading}
              >
                📥 Download Ticket
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  if (source && destination && date) {
                    const encodedSource = encodeURIComponent(source);
                    const encodedDestination = encodeURIComponent(destination);
                    navigate(`/search/${encodedSource}/${encodedDestination}/${date}`);
                  } else {
                    navigate('/');
                  }
                }}
              >
                Book Another Ticket
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking">
      <div className="container">
        <h1>Book Your Seat</h1>
        
        <div className="trip-summary card">
          <h3>Trip Details</h3>
          <p><strong>Route:</strong> {trip.route_name}</p>
          <p><strong>Bus:</strong> {trip.bus_number} - {trip.model}</p>
          <p><strong>Date:</strong> {new Date(trip.departure_date).toLocaleDateString()}</p>
          <p><strong>Departure:</strong> {formatTime(trip.departure_time)}</p>
          <p><strong>Arrival:</strong> {formatTime(trip.estimated_arrival_time)}</p>
        </div>

        {error && <div className="error">{error}</div>}

        {bookingStep === 'select' && (
          <>
            <div className="stops-selection card">
              <h3>Select Your Journey</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>From</label>
                  <select 
                    value={fromStop} 
                    onChange={(e) => setFromStop(e.target.value)}
                  >
                    {stops.map((stop, index) => (
                      <option key={stop.stop_id} value={stop.stop_id}>
                        {stop.stop_name} {index === 0 && '(Source)'}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label>To</label>
                  <select 
                    value={toStop} 
                    onChange={(e) => setToStop(e.target.value)}
                  >
                    {stops.map((stop, index) => (
                      <option 
                        key={stop.stop_id} 
                        value={stop.stop_id}
                        disabled={stops.findIndex(s => s.stop_id === fromStop) >= 
                                stops.findIndex(s => s.stop_id === stop.stop_id)}
                      >
                        {stop.stop_name} {index === stops.length - 1 && '(Destination)'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="seat-selection card">
              <h3>Select Your Seat</h3>
              <p className="info-text" style={{ marginBottom: '15px', color: '#666', fontSize: '14px' }}>
                Click on a seat to select it. The seat will be locked for 5 minutes when you proceed to passenger details.
              </p>
              <div className="seat-map">
                {seats.length === 0 ? (
                  <p>Loading seats...</p>
                ) : (
                  <>
                    <div className="seat-legend">
                      <div className="legend-item">
                        <span className="seat-available"></span>
                        <span>Available</span>
                      </div>
                      <div className="legend-item">
                        <span className="seat-locked"></span>
                        <span>Locked</span>
                      </div>
                      <div className="legend-item">
                        <span className="seat-booked"></span>
                        <span>Booked</span>
                      </div>
                    </div>
                    
                    <div className="seats-grid">
                      {seats.map((seat) => (
                        <button
                          key={seat.seat_id}
                          className={`seat ${getSeatStatusClass(seat.status)} ${
                            selectedSeat?.seat_id === seat.seat_id ? 'seat-selected' : ''
                          }`}
                          onClick={() => handleSeatClick(seat)}
                          disabled={seat.status !== 'available'}
                          title={`${seat.seat_number} - ${seat.seat_type}`}
                        >
                          {seat.seat_number}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {selectedSeat && fare && (
                <div className="fare-info">
                  <h4>Fare Details</h4>
                  <p><strong>Seat:</strong> {selectedSeat.seat_number} ({selectedSeat.seat_type})</p>
                  <p><strong>Distance:</strong> {fare.distance} km</p>
                  <p><strong>Total Fare:</strong> ₹{fare.fare}</p>
                </div>
              )}

              {selectedSeat && (
                <button 
                  className="btn btn-primary"
                  onClick={handleProceedToPassenger}
                  disabled={loading}
                >
                  {loading ? 'Locking Seat...' : 'Proceed to Passenger Details'}
                </button>
              )}
              
              {lockInfo && (
                <div className="lock-info">
                  <p>⚠️ Seat locked until: {new Date(lockInfo.expiresAt).toLocaleString()}</p>
                  <p className="lock-note">You have 5 minutes to complete the booking</p>
                </div>
              )}
            </div>
          </>
        )}

        {bookingStep === 'passenger' && (
          <div className="passenger-details card">
            <h3>Passenger Details</h3>
            {lockInfo && (
              <div className="lock-info" style={{ marginBottom: '20px' }}>
                <p>⚠️ Seat locked until: {new Date(lockInfo.expiresAt).toLocaleString()}</p>
                <p className="lock-note" style={{ fontSize: '14px', color: '#856404' }}>
                  You have 5 minutes to complete the booking. The lock will expire automatically if payment is not completed.
                </p>
              </div>
            )}
            <form onSubmit={handleBooking}>
              <div className="form-group">
                <label>Passenger Name *</label>
                <input
                  type="text"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={passengerEmail}
                  onChange={(e) => setPassengerEmail(e.target.value)}
                />
              </div>
              
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  value={passengerPhone}
                  onChange={(e) => setPassengerPhone(e.target.value)}
                  required
                />
              </div>

              {fare && (
                <div className="fare-summary">
                  <h4>Fare Summary</h4>
                  <p><strong>Total Amount:</strong> ₹{fare.fare}</p>
                </div>
              )}

              <div className="form-actions">
                <button 
                  type="button"
                  className="btn btn-secondary"
                  onClick={async () => {
                    // Release lock when going back
                    if (lockInfo) {
                      try {
                        await unlockSeat(lockInfo.lockId, null, sessionId);
                        setLockInfo(null);
                      } catch (e) {
                        console.error('Error releasing lock:', e);
                        // Continue anyway
                      }
                    }
                    setBookingStep('select');
                  }}
                >
                  Back
                </button>
                <button 
                  type="submit"
                  className="btn btn-success"
                  disabled={loading}
                >
                  {loading ? 'Processing...' : 'Confirm Booking'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Booking;

