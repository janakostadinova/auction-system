import React, { useState, useEffect } from 'react';
import { Box, Button, TextField, MenuItem, Select, InputLabel, FormControl, Card, CircularProgress, Typography } from '@mui/material';
import ProductService from '../services/ProductService';
import CategoryService from '../services/CategoryService';
import { useNavigate } from 'react-router-dom';

const AddProductForm = ({ onSubmit }) => {
    const [formValues, setFormValues] = useState({
        name: '',
        description: '',
        price: '',
        image: null,
        category: '',
    });

    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchCategories = async () => {
        try {
            const response = await CategoryService.getCategories();
            setCategories(response);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching categories:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormValues({
            ...formValues,
            [name]: value,
        });
    };

    const handleFileChange = (e) => {
        setFormValues({
            ...formValues,
            image: e.target.files[0],
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await ProductService.addProduct(formValues.name, formValues.description, formValues.price, formValues.category, formValues.image);
            navigate('/product');
        } catch (error) {
            console.log(error);
            const errorMessage = error.response?.data?.message || 'Error';
            setError(errorMessage);
        }
    };

    if (loading) {
        return <CircularProgress />;
    }

    return (
        <Card
            sx={{
                p: 4,
                maxWidth: 600,
                margin: 'auto',
                marginTop: 8,
                boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                borderRadius: '8px',
            }}
        >
            <Typography variant="h5" gutterBottom>
                Add New Product
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                    label="Name"
                    name="name"
                    value={formValues.name}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    sx={{ borderRadius: '4px', borderColor: '#ddd' }}
                />
                <TextField
                    label="Description"
                    name="description"
                    value={formValues.description}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    multiline
                    rows={4}
                    sx={{ borderRadius: '4px', borderColor: '#ddd' }}
                />
                <TextField
                    label="Price"
                    name="price"
                    type="number"
                    value={formValues.price}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    sx={{ borderRadius: '4px', borderColor: '#ddd' }}
                />
                <FormControl fullWidth>
                    <InputLabel id="category-label">Category</InputLabel>
                    <Select
                        labelId="category-label"
                        name="category"
                        value={formValues.category}
                        onChange={handleInputChange}
                        required
                        sx={{ borderRadius: '4px', borderColor: '#ddd' }}
                    >
                        {categories.map((category) => (
                            <MenuItem key={category.id} value={category.id}>
                                {category.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <Button variant="contained" component="label" sx={{ borderRadius: '4px' }}>
                    Upload Image
                    <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleFileChange}
                    />
                </Button>
                <Button type="submit" variant="contained" color="primary" sx={{ borderRadius: '4px' }}>
                    Add Product
                </Button>
                {error && <Typography color="error">{error}</Typography>}
            </Box>
        </Card>
    );
};

export default AddProductForm;
