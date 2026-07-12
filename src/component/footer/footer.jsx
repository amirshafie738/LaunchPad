import React from 'react';
import  "./footer.css"

const Footer = () => {
  return (
    <div className="hero-container">
      <div className="hero-card">
        <div className="hero-content">
          <h1 className="hero-title">
          Grow your business with us.  <span className="arrow-icon">➤</span>
          </h1>
          <p className="hero-description">
          Don't miss the opportunity and join our customer base today.
          </p>
          
          <div className="hero-form">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="hero-input" 
            />
            <button className="hero-button">
              Start ↗
            </button>
          </div>
        </div>
        
        <div className="hero-image-container">
          
          <img src="/logos/Rectangle 57.png" alt="Galaxy Hands" className="hero-image" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
