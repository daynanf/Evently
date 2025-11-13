import React from 'react';
import './Navbar.css';

function Navbar({ toggleDarkMode, isDarkMode }) {
  return (
    <div className='navContainer'>
     
    <nav className="navbar">
      <ul className="navbar-links " >
        <li><a href="/">Home</a></li>
        <li><a href="/">My Events</a></li>
        <li><a href="/">Calendar</a></li>
      </ul>
    </nav>
      <img
        src={isDarkMode ? '/light-mode.png' : '/dark-mode.png'}
        alt="Light Mode Toggle"
        className="dark-mode"
        onClick={toggleDarkMode}
      />
    </div>
  );
}

export default Navbar;