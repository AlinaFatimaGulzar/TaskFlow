import axiosInstance from './axiosInstance';

// 1. Backend se saare tasks get karne ka function
export const getTasks = async () => {
  try {
    const response = await axiosInstance.get('/tasks');
    return response.data.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Failed to fetch tasks');
  }
};

// 2. Naya Task create karne ka function
export const createTask = async (taskData) => {
  try {
    const response = await axiosInstance.post('/tasks', taskData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Failed to create task');
  }
};

// 3. Task ka status update/toggle karne ka function
export const updateTaskStatus = async (id, status) => {
  try {
    const response = await axiosInstance.patch(`/tasks/${id}`, { status });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Failed to update task');
  }
};