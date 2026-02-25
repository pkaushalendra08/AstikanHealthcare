// src/pages/Features.jsx
import React from 'react';

const CORE_SERVICES = [
  { icon: "🏥", title: "Doctor Consultation", desc: "In-person & Online specialists", bg: "bg-blue-600" },
  { icon: "🧪", title: "Home Lab Tests", desc: "1000+ tests, free pickup", bg: "bg-emerald-600" },
  { icon: "💊", title: "Medicine Delivery", desc: "Genuine, fast doorstep delivery", bg: "bg-amber-600" },
  { icon: "🩺", title: "Health Packages", desc: "Comprehensive preventive checkups", bg: "bg-purple-600" },
  { icon: "🚑", title: "Emergency Support", desc: "Priority ambulance & hospital help", bg: "bg-rose-600" },
  { icon: "💳", title: "Health Finance", desc: "Easy EMI for medical surgeries", bg: "bg-cyan-600" },
];

export default function Features({ setPage }) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* --- HERO SECTION (Modern Dark) --- */}
      <section className="relative pt-20 pb-24 px-6 overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-blue-950 text-center">
        {/* Decorative Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-from)_0%,transparent_65%)] from-blue-500/10 to-transparent pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] text-blue-400 uppercase bg-blue-500/10 border border-blue-500/20 rounded-full">
            Product Features
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight tracking-tight">
            Everything Healthcare. <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400">One Platform.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Astikan Health brings together all your health needs — from consultations to medicine delivery — designed for India's real needs.
          </p>
          <button 
            onClick={() => setPage("pricing")}
            className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-500 hover:shadow-2xl hover:shadow-blue-500/20 transition-all active:scale-95"
          >
            See Plans →
          </button>
        </div>
      </section>

      {/* --- CORE SERVICES GRID --- */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-black tracking-widest uppercase text-xs mb-3">Core Services</p>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Built for Every Health Need</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {CORE_SERVICES.map((f, i) => (
              <div key={i} className="group p-8 rounded-[2.5rem] border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-2xl hover:shadow-blue-100 transition-all duration-500">
                <div className={`w-14 h-14 ${f.bg} rounded-2xl flex items-center justify-center text-2xl shadow-lg mb-6 group-hover:scale-110 transition-transform`}>
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS (Timeline Style) --- */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-black tracking-widest uppercase text-xs mb-3">How It Works</p>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Healthcare in 3 Simple Steps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Horizontal Line for Desktop */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-slate-200 z-0" />
            
            {[
              { step: "01", icon: "📲", title: "Choose a Service", desc: "Browse doctors, lab tests, medicines, or health packages. Filter by specialization or location." },
              { step: "02", icon: "📅", title: "Book & Confirm", desc: "Select your preferred slot, get instant confirmation, and receive details on WhatsApp." },
              { step: "03", icon: "✅", title: "Get Care", desc: "Consult online or in-person, receive results digitally, and track everything from your dashboard." },
            ].map((s, i) => (
              <div key={i} className="relative z-10 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-linear-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-3xl shadow-xl mb-6 border-4 border-white">
                  {s.icon}
                </div>
                <div className="text-[0.65rem] font-black tracking-[0.3em] text-blue-600 uppercase mb-2">Step {s.step}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xs">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- COVERAGE AREA (Visual Split) --- */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-blue-600 font-black tracking-widest uppercase text-xs mb-3">Coverage Area</p>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Serving 6 Cities & Growing</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              We're rapidly expanding to bring affordable healthcare to more Indian cities. 
              Currently providing full-service coverage in:
            </p>
            <div className="grid grid-cols-2 gap-4 mb-10">
              {["Delhi NCR", "Noida", "Ghaziabad", "Greater Noida", "Meerut", "+ Surrounding"].map(c => (
                <div key={c} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 font-bold text-slate-700 text-sm">
                  <span className="text-emerald-500">📍</span> {c}
                </div>
              ))}
            </div>
            <button 
              onClick={() => setPage("contact")}
              className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all active:scale-95"
            >
              Check Availability →
            </button>
          </div>

          <div className="order-1 lg:order-2 bg-linear-to-br from-blue-50 to-indigo-50 rounded-[3rem] p-8 md:p-12 text-center border border-blue-100 shadow-sm relative">
            <div className="text-6xl mb-6">🗺️</div>
            <h3 className="text-4xl font-black text-blue-900 mb-2">6+ Cities</h3>
            <p className="text-blue-600 font-medium mb-8">Active service areas with 24/7 support</p>
            
            <div className="grid grid-cols-3 gap-4 border-t border-blue-200 pt-8">
              <div>
                <div className="text-xl md:text-2xl font-black text-slate-900">60K+</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Patients</div>
              </div>
              <div className="border-x border-blue-200">
                <div className="text-xl md:text-2xl font-black text-slate-900">500+</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Doctors</div>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-black text-slate-900">4.8★</div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FINAL CALL TO ACTION --- */}
      <section className="px-6 py-20 bg-slate-900 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Ready to Experience Better Healthcare?</h2>
          <p className="text-slate-400 text-lg mb-10">Pick a plan that works for you and your family.</p>
          <button 
            onClick={() => setPage("pricing")}
            className="px-10 py-5 bg-blue-600 text-white rounded-full font-black text-lg hover:scale-105 transition-transform shadow-2xl shadow-blue-500/20"
          >
            View Pricing Plans →
          </button>
        </div>
      </section>
      
    </div>
  );
}