import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <h1>Voice Assistant</h1>
      <nav>
        <Link to="/settings">Settings</Link>
      </nav>
    </header>
  );
};

export default Header;
