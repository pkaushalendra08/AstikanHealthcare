// src/components/Navbar.jsx
import React, { useState } from 'react';

export default function Navbar({ setPage, currentPage }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Features' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNav = (id) => {
    setPage(id);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => setPage('home')}
        >
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black group-hover:rotate-6 transition-transform">
            A
          </div>
          <span className="text-xl font-black tracking-tight text-slate-800">
            Astikan<span className="text-blue-600">Health</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-sm font-bold text-slate-500 ">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => setPage(link.id)}
              className={`transition-colors hover:text-blue-600 cursor-pointer ${
                currentPage === link.id ? 'text-blue-600 border-b-2 border-blue-600' : ''
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <button 
          onClick={() => setPage('dashboard')}
          className="hidden md:block bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-600 hover:shadow-lg transition-all active:scale-95"
        >
          Dashboard
        </button>

        {/* Mobile Hamburger Icon */}
        <button className="md:hidden text-slate-800 text-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className="text-center text-lg font-bold text-slate-700 hover:text-blue-600"
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => handleNav('dashboard')}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold"
          >
            Dashboard
          </button>
        </div>
      )}
    </nav>
  );
}