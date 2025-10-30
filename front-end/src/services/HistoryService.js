import axios from 'axios';
import {jwtDecode} from 'jwt-decode';

const API_URL = 'http://localhost:8080/api';

const getUserAuctions = async () => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    const username = jwtDecode(jwtToken).sub;
    const response = await axios.get(
      `${API_URL}/user/auctions/${username}`,
      {
        headers: {
          Authorization: `Bearer ${jwtToken}`
        }
      }
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error.response ? error.response.data : new Error('Error');
  }
};

export default {
  getUserAuctions
};
