import React, { useState, useEffect } from 'react';
import { 
  Button, 
  Paper, 
  Typography, 
  Grid, 
  TextField, 
  IconButton, 
  InputLabel, 
  MenuItem, 
  FormControl, 
  Select,
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  TablePagination 
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import CategoryService from '../services/CategoryService';
import { useNavigate } from 'react-router-dom';

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState({ name: '', parentCategoryId: '' });
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(3);
  const navigate = useNavigate();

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

    fetchCategories();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCategory({ ...newCategory, [name]: value });
  };

  const handleAddCategory = async () => {
    try {
      await CategoryService.addCategory(newCategory.name, newCategory.parentCategoryId);
      setNewCategory({ name: '', parentCategoryId: '' });
      window.location.reload();
    } catch (error) {
      setError('Error adding category');
    }
  };

  const handleEdit = (categoryId) => {
    navigate(`/edit/category/${categoryId}`);
  };

  const handleDelete = async (categoryId) => {
    try {
      await CategoryService.deleteCategory(categoryId);
      window.location.reload();
    } catch (error) {
      setError('Error deleting category');
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Paper 
      elevation={3} 
      sx={{ 
        p: 4, 
        maxWidth: 800, 
        margin: 'auto', 
        marginTop: 6,
        marginBottom: 3,
      }}
    >
      <Typography variant="h5" align="center" gutterBottom>
        Add New Category
      </Typography>

      {error && <Typography color="error">{error}</Typography>}

      <Grid container spacing={2} sx={{ marginBottom: 2 }}>
        <Grid item xs={12}>
          <TextField
            label="Category Name"
            name="name"
            fullWidth
            value={newCategory.name}
            onChange={handleInputChange}
            required
          />
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth>
            <InputLabel>Parent Category</InputLabel>
            <Select
              name="parentCategoryId"
              value={newCategory.parentCategoryId}
              onChange={handleInputChange}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleAddCategory}
          >
            Add Category
          </Button>
        </Grid>
      </Grid>

      <Typography variant="h6" align="center" sx={{ marginTop: 4 }}>
        Current Categories
      </Typography>
      <TableContainer component={Paper} sx={{ marginTop: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Category Name</strong></TableCell>
              <TableCell><strong>Parent Category</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {categories
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((category) => (
                <TableRow key={category.id}>
                  <TableCell>{category.name}</TableCell>
                  <TableCell>{category.parentCategory ? category.parentCategory.name : 'None'}</TableCell>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleEdit(category.id)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="secondary" onClick={() => handleDelete(category.id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          component="div"
          count={categories.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[3, 5, 10]}
        />
      </TableContainer>
    </Paper>
  );
};

export default CategoryList;
