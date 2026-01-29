import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { searchTrips } from '../services/api';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!source || !destination) {
      setError('Please enter source and destination');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const dateStr = date.toISOString().split('T')[0];
      const response = await searchTrips(source, destination, dateStr);
      
      if (response.data.length === 0) {
        setError('No trips found for the selected route and date');
        setLoading(false);
        return;
      }
      console.log(response.data);

      // Navigate to search results with URL parameters
      const encodedSource = encodeURIComponent(source);
      const encodedDestination = encodeURIComponent(destination);
      navigate(`/search/${encodedSource}/${encodedDestination}/${dateStr}`, { 
        state: { 
          trips: response.data
        } 
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to search trips');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <div className="container">
        <div className="search-section">
          <h1>Book Your Bus Ticket</h1>
          <p>Find and book bus tickets for your journey</p>
          
          <form onSubmit={handleSearch} className="search-form">
            <div className="form-row">
              <div className="form-group">
                <label>From</label>
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="Source city"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>To</label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Destination city"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Date</label>
                <DatePicker
                  selected={date}
                  onChange={(date) => setDate(date)}
                  minDate={new Date()}
                  dateFormat="yyyy-MM-dd"
                  className="date-picker"
                />
              </div>
              
              <div className="form-group">
                <label>&nbsp;</label>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Searching...' : 'Search Buses'}
                </button>
              </div>
            </div>
            
            {error && <div className="error">{error}</div>}
          </form>
        </div>

        <div className="features">
          <div className="feature-card">
            <h3>🎯 Easy Booking</h3>
            <p>Book your bus tickets in just a few clicks</p>
          </div>
          <div className="feature-card">
            <h3>📍 Multiple Stops</h3>
            <p>Book between any stops on the route</p>
          </div>
          <div className="feature-card">
            <h3>💺 Seat Selection</h3>
            <p>Choose your preferred seat</p>
          </div>
          <div className="feature-card">
            <h3>💰 Best Prices</h3>
            <p>Competitive pricing with dynamic fare calculation</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

