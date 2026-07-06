import axiosInstance from './axiosInstance';

// 1. Signup Request Function
export const registerUser = async (userData) => {
  try {
    // userData mein { name, email, password } hoga jo form se aayega
    const response = await axiosInstance.post('/auth/signup', userData);
    return response.data; // Backend ka response return karega
  } catch (error) {
    // Agar backend error de (jaise email already exists), to woh yahan catch hoga
    throw error.response ? error.response.data : new Error('Network Error');
  }
};

// 2. Login Request Function
export const loginUser = async (credentials) => {
  try {
    // credentials mein { email, password } hoga
    const response = await axiosInstance.post('/auth/login', credentials);
    return response.data; // Response mein user data aur Token milega!
  } catch (error) {
    throw error.response ? error.response.data : new Error('Network Error');
  }
};