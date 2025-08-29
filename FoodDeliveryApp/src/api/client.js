import axios from 'axios';

// Use your LAN/local IP (must be same network as your device/emulator)
export const BASE_URL = 'http://192.168.1.172/backend/api/';

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Add a response interceptor for error debugging
client.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default client;
