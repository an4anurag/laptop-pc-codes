import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    date: format(new Date(), 'yyyy-MM-dd'),
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.origin || !formData.destination) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.origin === formData.destination) {
      setError('Origin and destination cannot be the same');
      return;
    }

    setLoading(true);
    navigate(`/search?origin=${encodeURIComponent(formData.origin)}&destination=${encodeURIComponent(formData.destination)}&date=${formData.date}`);
  };

  const popularCities = ['Mumbai', 'Pune', 'Delhi', 'Jaipur', 'Bangalore', 'Chennai'];

  return (
    <div className="home-container">
      <div className="search-card">
        <h2>Search Buses</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="origin">From</label>
            <input
              type="text"
              id="origin"
              name="origin"
              value={formData.origin}
              onChange={handleChange}
              placeholder="Enter origin city"
              list="cities"
              required
            />
            <datalist id="cities">
              {popularCities.map((city) => (
                <option key={city} value={city} />
              ))}
            </datalist>
          </div>

          <div className="form-group">
            <label htmlFor="destination">To</label>
            <input
              type="text"
              id="destination"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="Enter destination city"
              list="cities"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Travel Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={format(new Date(), 'yyyy-MM-dd')}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? 'Searching...' : 'Search Buses'}
          </button>
        </form>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>🎫 Easy Booking</h3>
          <p>Book your bus tickets in just a few clicks</p>
        </div>
        <div className="feature-card">
          <h3>📍 Segment Booking</h3>
          <p>Book seats for any segment of your journey</p>
        </div>
        <div className="feature-card">
          <h3>🔄 Real-time Updates</h3>
          <p>Get instant updates on seat availability</p>
        </div>
      </div>
    </div>
  );
}

export default Home;



