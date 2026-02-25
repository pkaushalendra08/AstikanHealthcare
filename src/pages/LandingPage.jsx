import React from 'react';

const FEATURES_PREVIEW = [
  { icon: "🏥", title: "Doctor Consultation", desc: "In-person & Online specialists", bg: "bg-blue-600" },
  { icon: "🧪", title: "Home Lab Tests", desc: "1000+ tests, free pickup", bg: "bg-emerald-600" },
  { icon: "💊", title: "Medicine Delivery", desc: "Genuine, fast doorstep delivery", bg: "bg-amber-600" },
  { icon: "🩺", title: "Health Packages", desc: "Comprehensive preventive checkups", bg: "bg-purple-600" },
];

const TESTIMONIALS = [
  { name: "Rahul S.", loc: "Noida", text: "Fastest lab report I've ever received. Highly recommend!", initials: "RS", color: "bg-blue-500" },
  { name: "Priya V.", loc: "Delhi", text: "The medicine delivery is actually under 60 mins. Life saver.", initials: "PV", color: "bg-purple-500" }
];

export default function LandingPage({ setPage }) {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden bg-white selection:bg-blue-100">

      {/* --- HERO SECTION --- */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 px-6 overflow-hidden bg-slate-50">
        {/* Animated Background Orbs */}
        <div className="absolute -top-24 -right-24 w-64 h-64 md:w-96 md:h-96 bg-blue-200/50 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 md:w-96 md:h-96 bg-emerald-100/50 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm">
              <span className="text-blue-600 font-bold">★</span>
              <span className="text-xs md:text-sm font-semibold text-slate-600 tracking-wide uppercase">Trusted by 60,000+ people across India</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Healthcare That's <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-emerald-500">
                  Affordable,
                </span>
                {/* This creates a clean underline instead of a messy box */}
                <div className="absolute bottom-2 left-0 w-full h-3 bg-blue-100 -z-10 rounded-full opacity-50"></div>
              </span>
              <br className="hidden md:block" /> Accessible & Effortless
            </h1>

            <p className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Serving <span className="font-bold text-slate-800">Delhi NCR, Noida, Ghaziabad, Greater Noida, Meerut</span> and surrounding areas. Doctors, labs, medicines — all at your fingertips.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => setPage("contact")}
                className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 hover:-translate-y-1 transition-all shadow-xl shadow-blue-200 active:scale-95"
              >
                Book Consultation
              </button>
              <button
                onClick={() => setPage("features")}
                className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all active:scale-95"
              >
                Explore Services
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-slate-200">
              {[["60K+", "Happy Patients"], ["500+", "Verified Doctors"], ["24/7", "Support"], ["1000+", "Lab Tests"]].map(([v, l]) => (
                <div key={l}>
                  <div className="text-2xl font-black text-slate-900">{v}</div>
                  <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Card Sidebar (Visual Replacement for Hero Card) */}
          <div className="bg-slate-900 p-6 md:p-8 rounded-[2.5rem] shadow-2xl border-4 border-slate-800 transform rotate-1 md:rotate-2 hover:rotate-0 transition-transform duration-500">
            <p className="text-blue-400 text-xs font-black tracking-[0.2em] uppercase mb-6">Live Services</p>
            <div className="space-y-4">
              {FEATURES_PREVIEW.map((item) => (
                <div key={item.title} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-800 transition-colors border border-slate-700/50 group">
                  <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm md:text-base">{item.title}</h4>
                    <p className="text-slate-400 text-xs">{item.desc}</p>
                  </div>
                  <span className="ml-auto text-slate-600 group-hover:text-blue-400">→</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setPage("pricing")}
              className="w-full mt-6 py-4 bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-xl font-bold hover:brightness-110 transition-all"
            >
              View Plans from ₹299/mo →
            </button>
          </div>
        </div>
      </section>

      {/* --- TRUST BAR --- */}
      <div className="bg-white border-y border-slate-100 py-6 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto flex justify-between gap-8 px-6 min-w-max">
          {[["🔒", "HIPAA Compliant"], ["✅", "500+ Verified Doctors"], ["⚡", "Same-Day Results"], ["📍", "6 Cities Covered"], ["🕐", "24/7 Available"]].map(([icon, label]) => (
            <div key={label} className="flex items-center gap-2 text-slate-600 font-bold text-sm">
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* --- TESTIMONIALS (Dark Section) --- */}
      <section className="bg-slate-900 py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-black tracking-widest uppercase text-xs">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">Loved by Patients Across India</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 backdrop-blur-sm">
                <div className="text-yellow-400 mb-4">★★★★★</div>
                <p className="text-slate-300 text-lg italic mb-8">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${t.color} rounded-full flex items-center justify-center text-white font-bold`}>{t.initials}</div>
                  <div>
                    <div className="text-white font-bold">{t.name}</div>
                    <div className="text-slate-500 text-xs">📍 {t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-5xl mx-auto bg-linear-to-br from-blue-600 to-blue-800 rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-blue-200">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-2xl" />
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 relative z-10">Start Your Health Journey Today</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto relative z-10">Join 60,000+ Indians who've made healthcare simple with Astikan Health.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <button
              onClick={() => setPage("contact")}
              className="px-10 py-4 bg-white text-blue-700 rounded-full font-bold hover:scale-105 transition-transform"
            >
              Book Free Consultation
            </button>
            <button
              onClick={() => setPage("pricing")}
              className="px-10 py-4 bg-blue-500/30 text-white border border-blue-400/50 rounded-full font-bold hover:bg-blue-500/50 transition-all"
            >
              View Plans
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}