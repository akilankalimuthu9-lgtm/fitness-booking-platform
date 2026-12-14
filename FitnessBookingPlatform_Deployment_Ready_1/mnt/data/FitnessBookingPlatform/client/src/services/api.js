
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fitness-booking-platform-1.onrender.com/api',
});

export default api;
