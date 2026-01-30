import React, { useState } from 'react';

const QuickViewModal = ({ product, onClose }) => {
  if (!product) return null;

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10000,
    animation: 'fadeIn 0.3s ease-in'
  };

  const modalStyle = {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '15px',
    maxWidth: '600px',
    width: '90%',
    maxHeight: '80vh',
    overflow: 'auto',
    position: 'relative',
    animation: 'slideUp 0.3s ease-out'
  };

  const closeButtonStyle = {
    position: 'absolute',
    top: '15px',
    right: '15px',
    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    border: 'none',
    color: 'white',
    fontSize: '24px',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const badgeStyle = {
    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    display: 'inline-block',
    marginBottom: '15px'
  };

  return (
    <>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
      <div style={overlayStyle} onClick={onClose}>
        <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
          <button style={closeButtonStyle} onClick={onClose}>×</button>
          
          <div style={badgeStyle}>🎉 NEW FEATURE - GREEN VERSION</div>
          
          <h2 style={{marginTop: '10px', color: '#333'}}>{product.title}</h2>
          
          <div style={{display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap'}}>
            <img 
              src={product.image} 
              alt={product.title}
              style={{
                width: '200px',
                height: '200px',
                objectFit: 'contain',
                borderRadius: '10px',
                border: '1px solid #eee'
              }}
            />
            
            <div style={{flex: 1, minWidth: '250px'}}>
              <div style={{
                fontSize: '32px',
                fontWeight: 'bold',
                color: '#11998e',
                marginBottom: '15px'
              }}>
                ${product.price}
              </div>
              
              <div style={{
                backgroundColor: '#f8f9fa',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '15px'
              }}>
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                  <span><strong>Category:</strong></span>
                  <span style={{color: '#666'}}>{product.category}</span>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                  <span><strong>Rating:</strong></span>
                  <span style={{color: '#ffa500'}}>⭐ {product.rating?.rate || 'N/A'}</span>
                </div>
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                  <span><strong>Reviews:</strong></span>
                  <span style={{color: '#666'}}>{product.rating?.count || 0} reviews</span>
                </div>
              </div>
              
              <p style={{
                color: '#666',
                lineHeight: '1.6',
                fontSize: '14px'
              }}>
                {product.description}
              </p>
              
              <button style={{
                width: '100%',
                padding: '15px',
                marginTop: '20px',
                background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuickViewModal;
