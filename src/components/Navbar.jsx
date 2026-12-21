import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="nav">
      <div className="nav-container">
        <Link to="/" className="nav-logo" style={{ textDecoration: 'none' }}>
          lecto
        </Link>
        
        <div className="navButtons">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "nav-btn nav-btn-active" : "nav-btn"}
            style={{ textDecoration: 'none' }}
          >
            Главная
          </NavLink>
          
          <NavLink 
            to="/lecturers" 
            className={({ isActive }) => isActive ? "nav-btn nav-btn-active" : "nav-btn"}
            style={{ textDecoration: 'none' }}
          >
            Лекторы
          </NavLink>
          
          <NavLink 
            to="/about" 
            className={({ isActive }) => isActive ? "nav-btn nav-btn-active" : "nav-btn"}
            style={{ textDecoration: 'none' }}
          >
            О нас
          </NavLink>
          
          
          <NavLink 
            to="/partners" 
            className={({ isActive }) => isActive ? "nav-btn nav-btn-active" : "nav-btn"}
            style={{ textDecoration: 'none' }}
          >
            Партнёры
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;