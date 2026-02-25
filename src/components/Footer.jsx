// src/components/Footer.jsx
import React from 'react';

export default function Footer({ setPage }) {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">AH</div>
            <span className="text-xl font-bold text-white tracking-tight">Astikan<span className="text-blue-500">Health</span></span>
          </div>
          <p className="text-sm leading-relaxed">
            Your trusted partner for affordable and accessible healthcare across India. 
            Available in Delhi NCR, Noida, and beyond.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-sm">
            <li className="hover:text-blue-500 cursor-pointer" onClick={() => setPage('features')}>Online Consultation</li>
            <li className="hover:text-blue-500 cursor-pointer" onClick={() => setPage('features')}>Lab Tests</li>
            <li className="hover:text-blue-500 cursor-pointer" onClick={() => setPage('features')}>Medicine Delivery</li>
            <li className="hover:text-blue-500 cursor-pointer" onClick={() => setPage('features')}>Health Packages</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm">
            <li className="hover:text-blue-500 cursor-pointer" onClick={() => setPage('home')}>About Us</li>
            <li className="hover:text-blue-500 cursor-pointer" onClick={() => setPage('pricing')}>Pricing</li>
            <li className="hover:text-blue-500 cursor-pointer" onClick={() => setPage('contact')}>Contact</li>
            <li className="hover:text-blue-500 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Stay Connected</h4>
          <p className="text-xs mb-4">Subscribe for health tips and exclusive offers.</p>
          <div className="flex">
            <input type="email" placeholder="Enter email" className="bg-slate-800 border-none rounded-l-xl px-4 py-2 w-full text-sm focus:ring-1 focus:ring-blue-500 outline-none" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-r-xl font-bold text-sm">→</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-center text-xs">
        <p>© 2026 Astikan Health. Serving India with ❤️.</p>
        {/* Added extra padding for mobile browser bottom bars */}
        <div className="h-4 md:hidden"></div> 
      </div>
    </footer>
  );
}