import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import products from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetails(){
  const { id } = useParams();
  const navigate = useNavigate();
  const p = products.find(x=> x.id === id);
  const { add } = useCart();
  if(!p) return <div>Product not found</div>;

  function handleAdd(){
    add({...p, qty:1});
    navigate('/cart');
  }

  return (
    <div className="product-detail">
      <img src={p.image} alt={p.title} />
      <div className="detail-info">
        <h2>{p.title}</h2>
        <div className="product-price">&#x20B9;{p.price.toFixed(2)}</div>
        <p style={{color:'#444'}}>{p.description}</p>
        <div style={{marginTop:12}}>
          <button className="btn" onClick={handleAdd}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
