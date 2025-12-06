import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartPage(){
  const { items, setQty, remove, total } = useCart();

  function inc(p){ setQty(p.id, p.qty + 1); }
  function dec(p){ if(p.qty > 1) setQty(p.id, p.qty - 1); }

  return (
    <div className="cart-card">
      <h2>Your Cart</h2>
      {items.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <div>
          <table className="cart-table">
            <thead>
              <tr><th>Product</th><th>Qty</th><th>Price</th><th>Total</th><th></th></tr>
            </thead>
            <tbody>
              {items.map(p=> (
                <tr key={p.id}>
                  <td>{p.title}</td>
                  <td>
                    <div className="quantity">
                      <button className="qty-btn" onClick={()=>dec(p)}>-</button>
                      <span>{p.qty}</span>
                      <button className="qty-btn" onClick={()=>inc(p)}>+</button>
                    </div>
                  </td>
                  <td>${p.price.toFixed(2)}</td>
                  <td>${(p.price * p.qty).toFixed(2)}</td>
                  <td><button className="remove-btn" onClick={()=>remove(p.id)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="total-row">
            <div />
            <div>
              <strong>Grand Total:</strong>
              <div style={{fontSize:20, marginTop:6}}>${total.toFixed(2)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
