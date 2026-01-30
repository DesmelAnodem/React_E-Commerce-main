import React from 'react';

const VersionBanner = () => {
  const version = process.env.REACT_APP_VERSION || 'v1.0.0';
  const environment = process.env.REACT_APP_ENV || 'blue';
  
  const isGreen = environment === 'green';
  
  const bannerStyle = {
    position: 'fixed',
    top: '20px',
    right: '20px',
    padding: '12px 24px',
    borderRadius: '12px',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    alignItems: 'flex-end',
    boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
    fontWeight: '700',
    fontSize: '16px',
    background: isGreen
      ? 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'
      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white'
  };

  const headerStyle = {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  };

  const labelStyle = {
    background: 'rgba(255,255,255,0.3)',
    padding: '6px 12px',
    borderRadius: '6px',
    textTransform: 'uppercase',
    fontSize: '14px'
  };

  const featureBadgeStyle = {
    background: 'rgba(255,255,255,0.95)',
    color: isGreen ? '#11998e' : '#667eea',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    animation: isGreen ? 'pulse 2s infinite' : 'none'
  };

  return (
    <>
      <style>
        {`
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
        `}
      </style>
      <div style={bannerStyle}>
        <div style={headerStyle}>
          <span style={labelStyle}>{environment}</span>
          <span style={{fontFamily: 'monospace', fontSize: '18px'}}>{version}</span>
        </div>
        {isGreen && (
          <div style={featureBadgeStyle}>
            <span>✨</span>
            <span>Quick View Enabled</span>
          </div>
        )}
      </div>
    </>
  );
};

export default VersionBanner;
