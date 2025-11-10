// src/components/layout/Navbar.jsx
import React, { useState } from 'react';
import { FiSearch, FiShoppingCart, FiUser, FiX } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('shop');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const navItems = ['home', 'about', 'services', 'shop', 'faq', 'contact'];

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* اللوجو */}
        <div className="logo">
          <img src="src/assets/images/logo.png" alt="Pharmez Logo" />
        </div>

        {/* القائمة الرئيسية */}
        <ul className="nav-menu">
          {navItems.map((item) => (
            <li key={item}>
              <Link
                to={item === 'home' ? '/' : `/${item}`}
                className={activeLink === item ? 'active' : ''}
                onClick={() => setActiveLink(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Link>
            </li>
          ))}
        </ul>

        {/* الأيقونات */}
        <div className="nav-icons">
          <button onClick={() => setIsSearchOpen(!isSearchOpen)}>
            {isSearchOpen ? <FiX /> : <FiSearch />}
          </button>

          <button className="cart-icon">
            <FiShoppingCart />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>

          <button onClick={() => navigate('/login')}>
            <FiUser />
          </button>
        </div>

        {/* زر الموبايل */}
        <div className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </div>
      </div>

      {/* شريط البحث */}
      {isSearchOpen && (
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for medicines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
          <button
            onClick={() => {
              console.log('Searching for:', searchQuery);
              setIsSearchOpen(false);
            }}
          >
            Search
          </button>
        </div>
      )}

      {/* القائمة للـ Mobile */}
      {isMenuOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <Link
              key={item}
              to={item === 'home' ? '/' : `/${item}`}
              className={activeLink === item ? 'active' : ''}
              onClick={() => {
                setActiveLink(item);
                setIsMenuOpen(false);
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          ))}

          {/* زر اللوجين */}
          <Link
            to="/login"
            onClick={() => setIsMenuOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
