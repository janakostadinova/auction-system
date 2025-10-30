import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import ProductsList from './ProductsList';
import { Container, Grid } from '@mui/material';
import CategoryService from '../services/CategoryService';
import ProductService from '../services/ProductService';

const MainContainer = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      await fetchCategories();
      await fetchProducts(currentPage, selectedCategory);
    };

    fetchData();
  }, [currentPage, selectedCategory]);

  const fetchCategories = async () => {
    const response = await CategoryService.getCategories();
    setCategories(response);
  };

  const fetchProducts = async (page, category) => {
    const response = await ProductService.getProducts(category, page - 1, 3);
    setProducts(response.content);
    setTotalPages(response.totalPages);
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <Container maxWidth="xl">
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <Sidebar categories={categories} onSelectCategory={handleCategoryChange} />
        </Grid>
        <Grid item xs={12} md={9}>
          <ProductsList
            products={products}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </Grid>
      </Grid>
    </Container>
  );
};

export default MainContainer;
