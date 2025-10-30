import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const addCategory = async (name, parentCategoryId) => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    await axios.post(
      `${API_URL}/add/category`,
      { name, parentCategoryId },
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

const findCategoryById = async (id) => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    const response = await axios.get(
      `${API_URL}/edit/category/${id}`,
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

const getCategories = async () => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    const response = await axios.get(
      `${API_URL}/category`,
      {
        headers: {
          Authorization: `Bearer ${jwtToken}`
        }
      }
    );
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Error fetching categories');
  }
};

const editCategory = async (id, name, parentCategoryId) => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    await axios.post(
      `${API_URL}/edit/category/${id}`,
      { name, parentCategoryId },
      {
        headers: {
          Authorization: `Bearer ${jwtToken}`
        }
      }
    );
  } catch (error) {
    throw error.response ? error.response.data : new Error('Error fetching categories');
  }
};

const deleteCategory = async (id) => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    await axios.post(
      `${API_URL}/delete/category/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${jwtToken}`
        }
      }
    );
  } catch (error) {
    throw error.response ? error.response.data : new Error('Error fetching categories');
  }
};

export default {
  addCategory,
  getCategories,
  deleteCategory,
  findCategoryById,
  editCategory
};
