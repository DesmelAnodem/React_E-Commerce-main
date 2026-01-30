import React from 'react';

const GreenFeatureBanner = () => {
  const isGreen = process.env.REACT_APP_ENV === 'green';
  
  if (!isGreen) return null;

  const bannerStyle = {
    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    color: 'white',
    padding: '20px',
    textAlign: 'center',
    marginTop: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    animation: 'slideDown 0.5s ease-out'
  };

  return (
    <>
      <style>
        {`
          @keyframes slideDown {
            from { transform: translateY(-20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
      <div style={bannerStyle}>
        <h3 style={{margin: '0 0 10px 0'}}>
          🎉 New in Green Version!
        </h3>
        <p style={{margin: 0, fontSize: '16px'}}>
          ✨ Quick View feature now available on all products! 
          Click the "👁️ Quick View" button on any product to see details instantly.
        </p>
      </div>
    </>
  );
};

export default GreenFeatureBanner;
