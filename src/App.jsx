// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import LocationsPage from './pages/LocationsPage';
import MinistryPage from './pages/MinistryPage';
import DepartmentPage from './pages/DepartmentPage';
import NationalPortalPage from './pages/NationalPortalPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-base-200 flex flex-col font-sans transition-colors duration-300">
        <Navbar />
        {/* Added top padding because Navbar is now fixed/sticky */}
        <main className="flex-grow container mx-auto px-4 lg:px-8 pt-24 pb-12 overflow-x-hidden">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/ministry" element={<MinistryPage />} />
            <Route path="/department" element={<DepartmentPage />} />
            <Route path="/national-portal" element={<NationalPortalPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;