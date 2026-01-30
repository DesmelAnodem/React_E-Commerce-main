import React, { useState } from 'react';

const SendPackage = () => {
  const [formData, setFormData] = useState({
    pickupCity: '',
    deliveryCity: '',
    packageType: 'parcel',
    weight: '',
    recipientName: '',
    recipientPhone: ''
  });

  const cameroonCities = [
    "Yaoundé", "Douala", "Bamenda", "Garoua", "Bafoussam",
    "Maroua", "Ngaoundéré", "Bertoua", "Ebolowa", "Limbe"
  ];

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div style={{padding: '40px 20px', minHeight: '80vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'}}>
      <div style={{textAlign: 'center', marginBottom: '40px'}}>
        <h1 style={{fontSize: '3rem', color: '#2d3748', marginBottom: '10px'}}>📦 Send a Package</h1>
        <p style={{fontSize: '1.2rem', color: '#718096'}}>Fast delivery across Cameroon</p>
      </div>

      {submitted && (
        <div style={{
          maxWidth: '900px',
          margin: '0 auto 30px',
          padding: '20px',
          background: '#d4edda',
          color: '#155724',
          borderRadius: '12px',
          textAlign: 'center',
          fontSize: '18px',
          fontWeight: '600'
        }}>
          ✅ Package request submitted! We'll match you with a delivery agent.
        </div>
      )}

      <form onSubmit={handleSubmit} style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '40px',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{marginBottom: '20px', color: '#2d3748', fontSize: '1.5rem', borderBottom: '3px solid #667eea', paddingBottom: '10px'}}>
          📍 Pickup & Delivery Locations
        </h3>
        
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px'}}>
          <div>
            <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568'}}>
              Pickup City *
            </label>
            <select 
              value={formData.pickupCity}
              onChange={(e) => setFormData({...formData, pickupCity: e.target.value})}
              style={{width: '100%', padding: '14px', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '16px'}}
              required
            >
              <option value="">Select city</option>
              {cameroonCities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568'}}>
              Delivery City *
            </label>
            <select 
              value={formData.deliveryCity}
              onChange={(e) => setFormData({...formData, deliveryCity: e.target.value})}
              style={{width: '100%', padding: '14px', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '16px'}}
              required
            >
              <option value="">Select city</option>
              {cameroonCities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        <h3 style={{marginBottom: '20px', marginTop: '30px', color: '#2d3748', fontSize: '1.5rem', borderBottom: '3px solid #667eea', paddingBottom: '10px'}}>
          📋 Package Information
        </h3>

        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px'}}>
          <div>
            <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568'}}>
              Package Type *
            </label>
            <select 
              value={formData.packageType}
              onChange={(e) => setFormData({...formData, packageType: e.target.value})}
              style={{width: '100%', padding: '14px', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '16px'}}
              required
            >
              <option value="parcel">Small Parcel</option>
              <option value="heavy">Heavy Goods</option>
              <option value="food">Food Delivery</option>
              <option value="fragile">Fragile Items</option>
            </select>
          </div>
          <div>
            <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568'}}>
              Weight (kg) *
            </label>
            <input
              type="number"
              value={formData.weight}
              onChange={(e) => setFormData({...formData, weight: e.target.value})}
              style={{width: '100%', padding: '14px', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '16px'}}
              placeholder="e.g., 5"
              min="0.1"
              step="0.1"
              required
            />
          </div>
        </div>

        <h3 style={{marginBottom: '20px', marginTop: '30px', color: '#2d3748', fontSize: '1.5rem', borderBottom: '3px solid #667eea', paddingBottom: '10px'}}>
          👤 Recipient Details
        </h3>

        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
          <div>
            <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568'}}>
              Recipient Name *
            </label>
            <input
              type="text"
              value={formData.recipientName}
              onChange={(e) => setFormData({...formData, recipientName: e.target.value})}
              style={{width: '100%', padding: '14px', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '16px'}}
              placeholder="Full name"
              required
            />
          </div>
          <div>
            <label style={{display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568'}}>
              Recipient Phone *
            </label>
            <input
              type="tel"
              value={formData.recipientPhone}
              onChange={(e) => setFormData({...formData, recipientPhone: e.target.value})}
              style={{width: '100%', padding: '14px', border: '2px solid #e2e8f0', borderRadius: '10px', fontSize: '16px'}}
              placeholder="+237 6XX XX XX XX"
              required
            />
          </div>
        </div>

        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '18px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '20px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '30px',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)'
          }}
        >
          Find Delivery Agent
        </button>
      </form>
    </div>
  );
};

export default SendPackage;