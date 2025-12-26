import axios from 'axios';

const API_URL = 'http://localhost:5000/user/register'; 

export const registerUser = async (userData) => {
  try {
    const response = await axios.post(API_URL, userData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error("Server Error");
  }
};