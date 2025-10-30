import axios from 'axios';
import {jwtDecode} from 'jwt-decode';

const API_URL = 'http://localhost:8080/api';

const sendBid = async (productId, price) => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    const username = jwtDecode(jwtToken).sub;
    const response = await axios.post(
      `${API_URL}/bid`,
      { productId, username, price },
      {
        headers: {
          'Content-Type': 'application/json',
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
  sendBid,
};
