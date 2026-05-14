import React from 'react';

function AboutUs() {
  return (
    <div className="about-us-container" style={{ color: 'white', textAlign: 'center' }}>
      <h2 className="about-us-title" style={{ fontSize: '2rem', marginBottom: '15px' }}>About Paradise Nursery</h2>
      <p className="about-us-description" style={{ fontStyle: 'italic', marginBottom: '20px' }}>
        Where green dreams come true
      </p>
      <p className="about-us-content" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
        Welcome to Paradise Nursery, your ultimate destination for high-quality houseplants. 
        Our mission is to bring life, beauty, and fresher air into your living space. 
        Whether you are an experienced plant parent or just starting your green journey, 
        we provide carefully nurtured plants that fit perfectly into your home and lifestyle.
      </p>
    </div>
  );
}

export default AboutUs;