import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const API_URL = 'http://localhost:8080/api';

const getProducts = async (categoryId, page, size) => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    const response = await axios.get(
      `${API_URL}/product`,
      {
        params: { categoryId, page, size },
        headers: { Authorization: `Bearer ${jwtToken}` }
      }
    );
    console.log(response.data);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Error fetching products');
  }
};

const addProduct = async (name, description, price, categoryId, image) => {
  try {
    const jwtToken = localStorage.getItem('jwtToken');
    const username = jwtDecode(jwtToken).sub;

    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('categoryId', categoryId);
    formData.append('username', username);
    formData.append('image', image);

    const productRequestBlob = new Blob([JSON.stringify({
      name,
      description,
      price,
      categoryId,
      username
    })], { type: 'application/json' });

    formData.append('productRequest', productRequestBlob);

    await axios.post(`${API_URL}/add/product`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${jwtToken}`
      }
    });
  } catch (error) {
    console.error("Error adding product:", error);
    throw error.response ? error.response.data : new Error('Error');
  }
};

export default {
  addProduct,
  getProducts
};
