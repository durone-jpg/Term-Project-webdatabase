import { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Table from './Table.jsx';
import ProductGrid from './Grid.jsx';
import Search from './Search.jsx';  // Keep this import
import Cart from './Cart.jsx';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

const sourceURL = "https://fakestoreapi.com/products";

async function fetchElements() {
  try {
    const response = await fetch(sourceURL);
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
    return [];
  }
}

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const fetchedProducts = await fetchElements();
      setProducts(fetchedProducts);
      setFilteredProducts(fetchedProducts);
    };
    loadData();
  }, []);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((product) => product.id !== productId));
  };

  const calculateTotal = () => {
    return cart.reduce((total, product) => total + product.price, 0).toFixed(2);
  };

  return (
    <Router>
      <StrictMode>
        <AppBar position="sticky">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              E-Commerce App
            </Typography>
            <Button color="inherit" component={Link} to="/">Table View</Button>
            <Button color="inherit" component={Link} to="/grid">Grid View</Button>
            <Button color="inherit" component={Link} to="/cart">Cart</Button>
          </Toolbar>
        </AppBar>

        {/* Global Search Bar */}
        <Search products={products} setFilteredProducts={setFilteredProducts} />

        <Container sx={{ mt: 4 }}>
          <Routes>
            <Route path="/" element={<Table products={filteredProducts} addToCart={addToCart} />} />
            <Route path="/grid" element={<ProductGrid products={filteredProducts} addToCart={addToCart} />} />
            <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} calculateTotal={calculateTotal} />} />
          </Routes>
        </Container>
      </StrictMode>
    </Router>
  );
}

createRoot(document.getElementById('root')).render(<App />);