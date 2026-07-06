import axios from 'axios';

// 1. Axios ka ek custom instance banayein
const axiosInstance = axios.create({
  // Vite mein env variables ko import karne ka tarika import.meta.env hota hai
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Request Interceptor (Yeh ek security checker hai jo request bhejne se *pehle* chalta hai)
axiosInstance.interceptors.request.use(
  (config) => {
    // LocalStorage se saved token uthayein (jo login ke baad save hoga)
    const token = localStorage.getItem('token');
    
    // Agar token maujood hai, to use request ke Authorization header mein 'Bearer' ke sath add kar dein
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;