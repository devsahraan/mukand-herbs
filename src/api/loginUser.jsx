import axios from 'axios';

const API_URL = 'http://localhost:5000/user/login';

export const loginUser = async (email, password) => {
  try {
    const response = await axios.post(API_URL, {
      email : email,
      password : password,
    }, {
      headers: {
        'Content-Type': 'application/json',
        },
    });
    return response.data;
  } catch (error) {

    return error.response.data;
  }
};