export const API_BASE_URL = 'http://localhost:3000';

import axios from 'axios';

export const API = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
