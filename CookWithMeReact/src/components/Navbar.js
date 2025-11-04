import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand-name">CookWithMe</NavLink>
      <NavLink to="/" className="nav-link">
        Recipes
      </NavLink>
      <NavLink to="/favorites" className="nav-link">
        Favorites
      </NavLink>
      <NavLink to="/order" className="nav-link">
        Order
      </NavLink>
    </nav>
  );
};

export default Navbar;
