import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import SearchResults from './components/SearchResults';
import SeatSelection from './components/SeatSelection';
import BookingConfirmation from './components/BookingConfirmation';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <div className="container">
            <h1>🚌 Loylty Bus</h1>
            <p>Intercity Bus Ticketing System</p>
          </div>
        </header>
        <main className="app-main">
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/seats/:scheduleId" element={<SeatSelection />} />
              <Route path="/booking/:bookingId" element={<BookingConfirmation />} />
            </Routes>
          </div>
        </main>
        <footer className="app-footer">
          <div className="container">
            <p>&copy; 2024 Loylty Bus. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;



