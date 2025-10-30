import React, { useState, useEffect } from 'react';
import { TextField, Button, Grid, MenuItem, Typography, Paper, Alert } from '@mui/material';
import CategoryService from '../services/CategoryService';
import { useNavigate, useParams } from 'react-router-dom';

const CategoryForm = () => {
  const { id } = useParams();
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    parentCategoryId: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const fetchedCategories = await CategoryService.getCategories();
        setCategories(fetchedCategories);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setError('Error fetching categories');
      }
    };

    const fetchCategoryForEdit = async () => {
      if (id) {
        try {
          const category = await CategoryService.findCategoryById(id);
          setFormData({
            name: category.name,
            parentCategoryId: category.parentCategory ? category.parentCategory.id : '',
          });
        } catch (error) {
          setError('Error fetching category for editing');
        }
      }
    };

    fetchCategories();
    fetchCategoryForEdit();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await CategoryService.editCategory(id, formData.name, formData.parentCategoryId);
      navigate('/category');
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error';
      setError(errorMessage);
    }
  };

  return (
    <Paper 
      elevation={3} 
      sx={{ 
        p: 4, 
        maxWidth: 600, 
        margin: 'auto', 
        marginTop: 8
      }}
    >
      <Typography variant="h5" align="center" gutterBottom>
        Edit Category
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              label="Category Name"
              variant="outlined"
              fullWidth
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              select
              label="Parent Category"
              variant="outlined"
              fullWidth
              value={formData.parentCategoryId}
              name="parentCategoryId"
              onChange={handleChange}
              helperText="Select a parent category (optional)"
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>
                  {cat.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" color="primary" type="submit" fullWidth>
              Update Category
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default CategoryForm;
