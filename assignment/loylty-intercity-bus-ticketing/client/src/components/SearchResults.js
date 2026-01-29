import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { format } from 'date-fns';
import { searchBuses } from '../services/api';
import './SearchResults.css';

function SearchResults() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [boardingPoint, setBoardingPoint] = useState('');
  const [droppingPoint, setDroppingPoint] = useState('');

  const origin = searchParams.get('origin');
  const destination = searchParams.get('destination');
  const date = searchParams.get('date');

  useEffect(() => {
    if (origin && destination && date) {
      fetchBuses();
    }
  }, [origin, destination, date]);

  const fetchBuses = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await searchBuses(origin, destination, date);
      setBuses(data);
      // Set default boarding and dropping points
      setBoardingPoint(origin);
      setDroppingPoint(destination);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to search buses');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectBus = (scheduleId) => {
    if (!boardingPoint || !droppingPoint) {
      alert('Please enter boarding and dropping points');
      return;
    }
    navigate(`/seats/${scheduleId}?boarding=${encodeURIComponent(boardingPoint)}&dropping=${encodeURIComponent(droppingPoint)}`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Searching for buses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={() => navigate('/')} className="back-btn">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="search-results">
      <div className="search-header">
        <button onClick={() => navigate('/')} className="back-btn">
          ← Back to Search
        </button>
        <h2>Available Buses</h2>
        <div className="route-info">
          <span className="route-text">
            {origin} → {destination}
          </span>
          <span className="date-text">{format(new Date(date), 'MMM dd, yyyy')}</span>
        </div>
      </div>

      <div className="segment-inputs">
        <div className="input-group">
          <label>Boarding Point</label>
          <input
            type="text"
            value={boardingPoint}
            onChange={(e) => setBoardingPoint(e.target.value)}
            placeholder="Enter boarding point"
          />
        </div>
        <div className="input-group">
          <label>Dropping Point</label>
          <input
            type="text"
            value={droppingPoint}
            onChange={(e) => setDroppingPoint(e.target.value)}
            placeholder="Enter dropping point"
          />
        </div>
      </div>

      {buses.length === 0 ? (
        <div className="no-results">
          <p>No buses available for this route on the selected date.</p>
          <button onClick={() => navigate('/')} className="back-btn">
            Search Again
          </button>
        </div>
      ) : (
        <div className="buses-list">
          {buses.map((bus) => (
            <div key={bus.schedule_id} className="bus-card">
              <div className="bus-info">
                <div className="bus-name">{bus.bus_name}</div>
                <div className="bus-type">{bus.bus_type}</div>
              </div>
              <div className="bus-details">
                <div className="detail-item">
                  <span className="label">Departure:</span>
                  <span className="value">
                    {format(new Date(bus.departure_time), 'hh:mm a')}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Duration:</span>
                  <span className="value">{bus.duration_hours} hrs</span>
                </div>
                <div className="detail-item">
                  <span className="label">Available Seats:</span>
                  <span className="value">{bus.available_seats} / {bus.total_seats}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Fare:</span>
                  <span className="value fare">₹{bus.base_fare}</span>
                </div>
              </div>
              <button
                onClick={() => handleSelectBus(bus.schedule_id)}
                className="select-btn"
                disabled={bus.available_seats === 0}
              >
                {bus.available_seats === 0 ? 'Sold Out' : 'Select Seats'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchResults;



