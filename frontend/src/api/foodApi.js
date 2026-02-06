import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;
console.log('API URL:', API_URL);

export const getAllFoods = async () => {
  try {
    const token = localStorage.getItem('token'); // JWT token
    const response = await axios.get(`${API_URL}/foods`);
    console.log('Foods fetched:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching foods:', error);
    return [];
  }
};
