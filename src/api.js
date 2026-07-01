import axios from 'axios';

// Use your phone's local IP address when Django is running
// Find it with: ip addr | grep inet
const API_URL = 'http://10.60.14.184:8000/api/';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
