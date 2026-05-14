import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleStart = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <h1 className="landing-title">Paradise Nursery</h1>
          <p className="landing-subtitle">Where green dreams come true</p>
          <button className="get-started-btn" onClick={handleStart}>
            Get Started
          </button>
          <div style={{ marginTop: '50px', maxWidth: '600px', padding: '20px', background: 'rgba(0,0,0,0.6)', borderRadius: '10px' }}>
            <AboutUs />
          </div>
        </div>
      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;