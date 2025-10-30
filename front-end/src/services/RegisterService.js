import axios from 'axios';

const API_URL = 'http://localhost:8080/api'; 

const register = async (firstName, lastName, username, password, userRole) => {
  try {
    await axios.post(`${API_URL}/register`, { firstName, lastName, username, password, userRole });
  } catch (error) {
    throw error.response ? error.response.data : new Error('Username already exists');
  }
};

export default {
  register,
};
