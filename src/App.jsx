// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Smooth scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case 'home': return <LandingPage setPage={setCurrentPage} />;
      case 'features': return <Features setPage={setCurrentPage} />;
      case 'pricing': return <Pricing setPage={setCurrentPage} />;
      case 'dashboard': return <Dashboard />;
      case 'contact': return <Contact setPage={setCurrentPage} />;
      default: return <LandingPage setPage={setCurrentPage} />;
    }
  };

  return (
    /* min-h-svh (Small Viewport Height) is the modern fix for mobile address bars */
    <div className="flex flex-col min-h-svh bg-white selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      
      <Navbar setPage={setCurrentPage} currentPage={currentPage} />

      {/* Main grows to fill space, pushing footer down */}
      <main className="grow w-full relative">
        {renderContent()}
      </main>

      <Footer setPage={setCurrentPage} />

      {/* Mobile-Only Quick Action - strictly hidden on Desktop */}
      <div className="md:hidden fixed bottom-6 right-6 z-40">
        <button 
          onClick={() => setCurrentPage('contact')}
          className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center text-xl active:scale-90 transition-transform border-4 border-white"
        >
          📞
        </button>
      </div>
    </div>
  );
}