// src/pages/Pricing.jsx
import React, { useState } from 'react';

const PLANS = [
  {
    name: "Essential",
    price: "₹299",
    desc: "Perfect for individuals looking for basic coverage.",
    features: ["2 Consultations/mo", "10% Pharmacy Discount", "Digital Records", "24/7 Chat Support"],
    missing: ["Home Lab Pickup", "Surgery Finance", "Family Sharing"],
    popular: false
  },
  {
    name: "Care Plus",
    price: "₹899",
    desc: "Comprehensive health coverage for you and your spouse.",
    features: ["Unlimited Consultations", "20% Pharmacy Discount", "Free Home Lab Pickup", "Surgery Finance Assistance", "Priority Support"],
    missing: ["Family Sharing"],
    popular: true
  },
  {
    name: "Family First",
    price: "₹1,499",
    desc: "The ultimate peace of mind for your entire household.",
    features: ["Everything in Care Plus", "Up to 4 Family Members", "Free Quarterly Checkups", "Personal Health Manager"],
    missing: [],
    popular: false
  }
];

export default function Pricing({ setPage }) {
  const [annual, setAnnual] = useState(false);

  const getDisplayPrice = (monthlyPrice) => {
    const num = parseInt(monthlyPrice.replace(/[^0-9]/g, ""));
    return annual ? `₹${Math.floor(num * 10).toLocaleString("en-IN")}` : monthlyPrice;
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* --- HERO SECTION --- */}
      <section className="pt-20 pb-32 px-6 bg-linear-to-br from-slate-950 via-slate-900 to-blue-900 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-blue-400 font-black tracking-widest uppercase text-xs mb-4">Pricing Plans</p>
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">
            Simple, Transparent <span className="text-blue-400 underline decoration-blue-500/30">Pricing</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-xl mx-auto">
            No hidden charges. Pick the plan that fits your family's healthcare needs.
          </p>

          {/* TOGGLE */}
          <div className="inline-flex p-1.5 bg-slate-800/50 backdrop-blur-md rounded-full border border-slate-700">
            <button 
              onClick={() => setAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${!annual ? "bg-white text-slate-900 shadow-lg" : "text-slate-400 hover:text-white"}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${annual ? "bg-white text-slate-900 shadow-lg" : "text-slate-400 hover:text-white"}`}
            >
              Annual <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">Save 17%</span>
            </button>
          </div>
        </div>
      </section>

      {/* --- PRICING CARDS --- */}
      <section className="px-6 -mt-16 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PLANS.map((plan) => (
            <div 
              key={plan.name} 
              className={`relative p-8 rounded-[2.5rem] transition-all duration-500 ${
                plan.popular 
                ? "bg-white shadow-2xl shadow-blue-200 border-2 border-blue-500 scale-105 z-10" 
                : "bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:-translate-y-2"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-linear-to-r from-blue-600 to-blue-400 text-white text-[10px] font-black tracking-widest px-6 py-2 rounded-full shadow-lg">
                  ⭐ MOST POPULAR
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-black text-slate-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">{getDisplayPrice(plan.price)}</span>
                  <span className="text-slate-400 text-sm font-bold">/{annual ? 'year' : 'mo'}</span>
                </div>
                <p className="text-slate-500 text-sm mt-4 leading-relaxed">{plan.desc}</p>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map(f => (
                  <div key={f} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                    <span className="text-emerald-500 text-lg">✓</span> {f}
                  </div>
                ))}
                {plan.missing.map(f => (
                  <div key={f} className="flex items-start gap-3 text-sm font-medium text-slate-300">
                    <span className="text-slate-200 text-lg">✗</span> {f}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setPage("contact")}
                className={`w-full py-4 rounded-2xl font-black text-sm transition-all active:scale-95 ${
                  plan.popular 
                  ? "bg-blue-600 text-white shadow-xl shadow-blue-200 hover:bg-blue-700" 
                  : "bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {plan.popular ? "Get Started Now" : "Choose Plan"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-500 font-medium">Everything you need to know about our service.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              ["Can I cancel anytime?", "Yes! You can cancel your subscription anytime from your dashboard with zero fees."],
              ["Is there a free trial?", "We offer a 7-day trial for the Care+ plan. No credit card is required."],
              ["Can I switch plans?", "Absolutely. Upgrade or downgrade instantly; we'll pro-rate the difference."],
              ["Are medicines authentic?", "100% genuine medicines sourced directly from certified pharmacy partners."]
            ].map(([q, a]) => (
              <div key={q} className="bg-white p-6 rounded-3xl border border-slate-200 hover:border-blue-300 transition-colors">
                <h4 className="font-bold text-slate-900 mb-2">{q}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-slate-400 text-sm mb-6">Still have questions?</p>
            <button 
              onClick={() => setPage("contact")}
              className="px-8 py-3 border-2 border-slate-900 text-slate-900 rounded-full font-bold hover:bg-slate-900 hover:text-white transition-all"
            >
              Contact Support
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}