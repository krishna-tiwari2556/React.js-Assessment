import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header(){
  const { count } = useCart();
  const navigate = useNavigate();
  const logged = !!localStorage.getItem('loggedIn');
  function logout(){ localStorage.removeItem('loggedIn'); navigate('/login'); }
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand"><Link to="/products" style={{textDecoration:'none', color:'var(--accent)'}}>Krishna Store</Link></div>
        <div className="header-links">
          {logged ? (
            <>
              <Link to="/products">Products</Link>
              <Link to="/cart">Cart ({count})</Link>
              <a onClick={logout} style={{cursor:'pointer', marginLeft:12}}>Logout</a>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}
