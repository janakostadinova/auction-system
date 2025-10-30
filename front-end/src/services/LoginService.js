import axios from 'axios';

const API_URL = 'http://localhost:8080/api'; 

const login = async (username, password) => {
  try {
    const response = await axios.post(
      `${API_URL}/login`, 
      { username, password },
      {
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Invalid username or password');
  }
};

export default {
  login
};
