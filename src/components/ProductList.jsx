import React, { useMemo, useState } from 'react';
import products from '../data/products';
import ProductCard from './ProductCard';

export default function ProductList(){
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('');
  const [cat, setCat] = useState('');

  const cats = useMemo(()=>[...new Set(products.map(p=>p.category))],[]);

  const filtered = useMemo(()=>{
    let list = products.slice();
    if(cat) list = list.filter(p=>p.category === cat);
    if(query) list = list.filter(p => p.title.toLowerCase().includes(query.toLowerCase()) || p.short.toLowerCase().includes(query.toLowerCase()));
    if(sort === 'price_asc') list.sort((a,b)=> a.price - b.price);
    if(sort === 'price_desc') list.sort((a,b)=> b.price - a.price);
    return list;
  }, [query, sort, cat]);

  return (
    <div>
      <h2>Products</h2>
      <div className="filter-row">
        <input className="search" placeholder="Search products..." value={query} onChange={e=>setQuery(e.target.value)} />
        <select className="select" value={cat} onChange={e=>setCat(e.target.value)}>
          <option value="">All Categories</option>
          {cats.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="select" value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
        </select>
      </div>

      <div className="product-grid">
        {filtered.map(p => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </div>
  );
}
