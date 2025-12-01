import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { UserProvider } from './context/UserContext';
import MainLayout from './layout/MainLayout';

import Home from './pages/Home';
import Shop from './pages/Shop';
// Placeholder Pages (we will create these next)
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';

import Collections from './pages/Collections';
import About from './pages/About';
import ComingSoon from './pages/ComingSoon';
import Wishlist from './pages/Wishlist';

function App() {
  return (
    <UserProvider>
      <ProductProvider>
        <CartProvider>
          <Router>
            <MainLayout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/about" element={<About />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin" element={<AdminDashboard />} />

                {/* Support Pages */}
                <Route path="/faq" element={<ComingSoon />} />
                <Route path="/shipping" element={<ComingSoon />} />
                <Route path="/terms" element={<ComingSoon />} />
                <Route path="/privacy" element={<ComingSoon />} />
                <Route path="/contact" element={<ComingSoon />} />
                <Route path="/sitemap" element={<ComingSoon />} />
              </Routes>
            </MainLayout>
          </Router>
        </CartProvider>
      </ProductProvider>
    </UserProvider>
  );
}

export default App;
