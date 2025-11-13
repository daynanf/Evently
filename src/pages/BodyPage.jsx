import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './body.css';

function Body() {
  const features = [
    'Find Events',
    'Create Plans',
    'Share Moments'
  ];

  return (
    <div className="body">
      <h1>Evently</h1>
      <p className='description'>Discover, Plan, Experience.</p>
      <div className="dot-container">
        {features.map((text, index) => (
          <h3 className="dot" key={index}>{text}</h3>
        ))}
      </div>
      <Link to="/signup" className="signup-link">
        <button className="Get-Started-button">
          Get Started
        </button>
      </Link>
      
      <p className="body-text">Connect to your next great event</p>
    </div>
  );
}

export default Body;