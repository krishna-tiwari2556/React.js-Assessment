import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import CartPage from './components/CartPage';
import Header from './components/Header';

function RequireAuth({ children }) {
  const authed = !!localStorage.getItem('loggedIn');
  return authed ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <div className="app-root">
      <Header />
      <main className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/products"
            element={<RequireAuth><ProductList /></RequireAuth>}
          />
          <Route
            path="/products/:id"
            element={<RequireAuth><ProductDetails /></RequireAuth>}
          />
          <Route
            path="/cart"
            element={<RequireAuth><CartPage /></RequireAuth>}
          />
          <Route path="/" element={<Navigate to="/products" replace />} />
        </Routes>
      </main>
    </div>
  );
}
