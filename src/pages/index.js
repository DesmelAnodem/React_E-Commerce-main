import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import VersionBanner from '../components/VersionBanner';
import SendPackage from './SendPackage';
// ... your other importjiojd
export { default as Home } from './Home';
export { default as Products } from './Products';
export { default as Product } from './Product';
export { default as AboutPage } from './AboutPage';
export { default as ContactPage } from './ContactPage';
export { default as Cart } from './Cart';
export { default as Login } from './Login';
export { default as Register } from './Register';
export { default as Checkout } from './Checkout';
export { default as PageNotFound } from './PageNotFound';
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <Router>
      <VersionBanner />
      {/* Your existing routes */}
      <Routes>
        {/* ... your existing routes ... */}
        <Route path="/send-package" element={<SendPackage />} />
      </Routes>
    </Router>
  </React.StrictMode>
);