import axios from 'axios';

const API_URL = "http://localhost:5000/user/verify-otp"

export const verifyUserOtp = async (email,otp) => {
    try{
        const response = await axios.post(API_URL, {
            tempemail: email,
            tempotp: otp
        } , {
            headers: {
        'Content-Type': 'application/json',
      },
    });
       return response.data;
  } catch (error) {
    return error.response.data 
  }
};