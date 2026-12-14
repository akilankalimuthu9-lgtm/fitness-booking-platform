import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fitness-booking-api-zg3b.onrender.com/api',
});

export default api;