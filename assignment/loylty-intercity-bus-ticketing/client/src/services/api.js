import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const searchBuses = async (origin, destination, date) => {
  const response = await api.get('/routes/search', {
    params: { origin, destination, date },
  });
  return response.data;
};

export const getSeatAvailability = async (scheduleId, boardingPoint, droppingPoint) => {
  const response = await api.get(`/bookings/availability/${scheduleId}`, {
    params: { boardingPoint, droppingPoint },
  });
  return response.data;
};

export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

export const getBooking = async (bookingId) => {
  const response = await api.get(`/bookings/${bookingId}`);
  return response.data;
};

export default api;



