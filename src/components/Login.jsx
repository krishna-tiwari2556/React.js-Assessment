import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useForm from '../hooks/useForm';

function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(p){
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(p);
}

export default function Login(){
  const [form, onChange] = useForm({ email: '', password: '' });
  const [touched, setTouched] = useState({});
  const navigate = useNavigate();

  const emailOk = validateEmail(form.email);
  const passOk = validatePassword(form.password);
  const valid = emailOk && passOk;

  function handleSubmit(e){
    e.preventDefault();
    if (!valid) return;

    localStorage.setItem('loggedIn', JSON.stringify({ email: form.email }));
    navigate('/products');
  }

  return (
    <div className="login-card">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        {/* EMAIL FIELD */}
        <div className="field">
          <label>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={(e) => {
              onChange(e);
              setTouched(t => ({ ...t, email: true }));
            }}
          />

          {/* Fixed-height container prevents layout shift */}
          <div style={{ minHeight: "18px" }}>
            {!emailOk && touched.email && (
              <div className="error">Enter a valid email.</div>
            )}
          </div>
        </div>

        {/* PASSWORD FIELD */}
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={(e) => {
              onChange(e);
              setTouched(t => ({ ...t, password: true }));
            }}
          />

          <div style={{ minHeight: "30px" }}>
            {!passOk && touched.password && (
              <div className="error">
                Password must be 8+ chars, contain upper, lower, number and special char.
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button className="btn" disabled={!valid}>Login</button>
        </div>

      </form>
    </div>
  );
}
