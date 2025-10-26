// app/login/page.jsx
'use client';

import React from 'react';
import '../../styles/global.css';




export default function LoginPage() {
  return (
    <div className="auth-container">
      <form className="auth-form">
        <h2 className="auth-title">Welcome Back!</h2>

        <input
          type="email"
          placeholder="Enter Your Email"
          className="auth-input"
          required
        />

        <input
          type="password"
          placeholder="Enter Your Password"
          className="auth-input"
          required
        />

        <button type="submit" className="auth-button">
          Login
        </button>

        <div className="auth-options">
          <label>
            <input type="checkbox" />
            Remember me
          </label>
          <a href="#">Lost Password?</a>
        </div>

        <div className="auth-link">
          <p>
            Join now, create your <a href="#">FREE account</a>
          </p>
        </div>
      </form>
    </div>
  );
}
