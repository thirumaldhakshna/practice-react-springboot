import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import CartSummary from './pages/CartSummary';
import './App.css'; // Just in case it's still being loaded

function App() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    navigate('/cart');
  };

  return (
    <div className="app-container">
      <Header cartCount={cart.length} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} />} />
          <Route path="/cart" element={<CartSummary cart={cart} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
