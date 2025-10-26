// app/login/page.jsx
'use client';

import React from 'react';

export default function LoginPage() {
  return (
    <div className="auth-container">
      <form className="auth-form">
        <h2 className="auth-title">Welcome Back!</h2>
        <input type="email" placeholder="Enter Your Email" className="auth-input" />
        <input type="password" placeholder="Enter Your Password" className="auth-input" />
        <button type="submit" className="auth-button">Login</button>

        <div className="auth-link">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <br />
          <a href="#">Lost Password?</a>
        </div>

        <div className="auth-link">
          <p>Join now, create your <a href="#">FREE account</a></p>
        </div>
      </form>
    </div>
  );
}
