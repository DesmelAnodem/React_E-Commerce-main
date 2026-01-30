import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import QuickViewModal from './QuickViewModal';

const ProductCard = ({ product }) => {
  const [showQuickView, setShowQuickView] = useState(false);
  const isGreen = process.env.REACT_APP_ENV === 'green';

  const quickViewButtonStyle = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 'bold',
    zIndex: 10,
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    transition: 'all 0.3s ease'
  };

  return (
    <>
      <div className="card text-center h-100" style={{position: 'relative'}}>
        {isGreen && (
          <button 
            style={quickViewButtonStyle}
            onClick={() => setShowQuickView(true)}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.1)';
              e.target.style.boxShadow = '0 6px 12px rgba(0,0,0,0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
            }}
          >
            👁️ Quick View
          </button>
        )}
        
        <img
          className="card-img-top p-3"
          src={product.image}
          alt={product.title}
          height={300}
        />
        <div className="card-body">
          <h5 className="card-title">
            {product.title.substring(0, 50)}...
          </h5>
          <p className="card-text">${product.price}</p>
          <Link to={`/product/${product.id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
      
      {showQuickView && (
        <QuickViewModal 
          product={product} 
          onClose={() => setShowQuickView(false)}
        />
      )}
    </>
  );
};

export default ProductCard;
