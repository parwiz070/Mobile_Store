import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/service">Service</Link>
      <Link to="/purchase">Purchase</Link>
      <Link to="/login">Login</Link>
          </nav>
  );
}

export default Navbar;
