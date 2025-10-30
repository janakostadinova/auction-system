import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const API_URL = 'http://localhost:8080/api';

const payment = async (balance) => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    const username = jwtDecode(jwtToken).sub;
    await axios.post(
      `${API_URL}/addBalance`, 
      { username, balance },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${jwtToken}`
        }
      }
    );
  } catch (error) {
    throw error.response ? error.response.data : new Error('Error');
  }
};

const getBalance = async () => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    const username = jwtDecode(jwtToken).sub;
    const response = await axios.get(
      `${API_URL}/balance/${username}`, 
      {
        headers: {
          Authorization: `Bearer ${jwtToken}`
        }
      }
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Error');
  }
};

export default {
  payment,
  getBalance
};
