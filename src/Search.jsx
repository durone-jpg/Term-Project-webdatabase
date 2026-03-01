import React, { useState, useEffect } from 'react';
import { TextField, Button } from '@mui/material'; // Material-UI components for styling

const Search = ({ products, setFilteredProducts }) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Filter products based on search term whenever it or products change
    const filtered = products.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered); // Update filtered products list
  }, [searchTerm, products, setFilteredProducts]); // Dependency array

  const handleSearch = (event) => {
    setSearchTerm(event.target.value.toLowerCase());
  };

  const clearSearch = () => {
    setSearchTerm(''); // Clear the search term
  };

  return (
    <div className="search-container" style={{ marginBottom: '20px' }}>
      <TextField
        label="Search Products"
        variant="outlined"
        value={searchTerm}
        onChange={handleSearch}
        fullWidth
        style={{ marginBottom: '10px' }}
      />
      <Button variant="outlined" color="secondary" onClick={clearSearch}>
        Clear Search
      </Button>
    </div>
  );
};

export default Search;