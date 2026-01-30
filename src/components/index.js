import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import VersionBanner from '../components/VersionBanner';
import SendPackage from '../pages/SendPackage';
// ... your other imports
export { default as Navbar } from './Navbar';
export { default as Main } from './main';
export { default as Product } from './Products';
export { default as Footer } from './Footer';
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
export { default as VersionBanner } from './VersionBanner';
export { default as QuickViewModal } from './QuickViewModal';
export { default as ProductCard } from './ProductCard';
export { default as GreenFeatureBanner } from './GreenFeatureBanner';
