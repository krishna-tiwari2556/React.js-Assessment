import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({p}){
  return (
    <div className="product-card">
      <img src={p.image} alt={p.title} />
      <div className="card-body">
        <div className="product-title">{p.title}</div>
        <div className="product-short">{p.short}</div>
        <div className="product-price">&#x20B9;{p.price.toFixed(2)}</div>
        <div style={{marginTop:10}}>
          <Link to={`/products/${p.id}`} className="btn" style={{textDecoration:'none'}}>View</Link>
        </div>
      </div>
    </div>
  );
}
