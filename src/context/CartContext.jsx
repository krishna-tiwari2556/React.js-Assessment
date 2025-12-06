import React, { createContext, useReducer, useContext, useEffect } from 'react';

const CartStateContext = createContext();
const CartDispatchContext = createContext();

function cartReducer(state, action){
  switch(action.type){
    case 'INITIALISE': return action.payload;
    case 'ADD': {
      const existing = state.find(p => p.id === action.payload.id);
      if(existing){
        return state.map(p => p.id === action.payload.id ? {...p, qty: p.qty + (action.payload.qty||1)} : p);
      }
      return [...state, {...action.payload, qty: action.payload.qty || 1}];
    }
    case 'REMOVE': return state.filter(p => p.id !== action.payload);
    case 'SET_QTY': return state.map(p => p.id===action.payload.id?{...p, qty:action.payload.qty}:p);
    case 'CLEAR': return [];
    default: return state;
  }
}

export function CartProvider({children}){
  const [state, dispatch] = useReducer(cartReducer, []);

  useEffect(()=>{
    const raw = localStorage.getItem('cart_v1');
    if(raw){
      try{ dispatch({type:'INITIALISE', payload: JSON.parse(raw)}); }catch(e){}
    }
  },[]);

  useEffect(()=>{ localStorage.setItem('cart_v1', JSON.stringify(state)); }, [state]);

  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

export function useCart(){
  const state = useContext(CartStateContext);
  const dispatch = useContext(CartDispatchContext);
  if(state === undefined) throw new Error('useCart must be used inside CartProvider');
  const add = (item) => dispatch({type:'ADD', payload:item});
  const remove = (id) => dispatch({type:'REMOVE', payload:id});
  const setQty = (id, qty) => dispatch({type:'SET_QTY', payload:{id, qty}});
  const clear = () => dispatch({type:'CLEAR'});
  const total = state.reduce((s,p)=> s + p.price * p.qty, 0);
  const count = state.reduce((s,p)=> s + p.qty, 0);
  return {items: state, add, remove, setQty, clear, total, count};
}
