// src/pages/Contact.jsx
import React, { useState } from 'react';

export default function Contact({ setPage }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* --- HERO HEADER --- */}
      <section className="bg-linear-to-br from-slate-950 via-slate-900 to-blue-900 pt-20 pb-32 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-blue-400 font-black tracking-widest uppercase text-xs mb-4">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">Your Health Journey Starts Here</h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto">
            Reach out for a free consultation, to book a service, or just to learn more about our plans.
          </p>
        </div>
      </section>

      {/* --- MAIN CONTACT GRID --- */}
      <section className="px-6 -mt-16 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT SIDE: INFO & TRUST PILLARS */}
          <div className="lg:pr-12 px-1"> {/* Added minor horizontal padding for mobile breathing room */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-400 mb-6 leading-tight tracking-tight">
              Let's Talk About <br className="sm:hidden" /> Your Health
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Whether you have a question about our services or need immediate support — our team is here for you, 24/7.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 mb-10">
              {[
                { icon: "📞", title: "Call Us", info: "+91 98765 43210", sub: "8 AM – 10 PM IST" },
                { icon: "📧", title: "Email Us", info: "support@astikan.health", sub: "Replies in 2 hours" },
                { icon: "📍", title: "Service Areas", info: "Delhi NCR & Noida", sub: "6 Cities Covered" },
                { icon: "💬", title: "WhatsApp", info: "+91 98765 43210", sub: "Instant Support" }
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 bg-blue-50 rounded-2xl flex items-center justify-center text-xl shadow-sm border border-blue-100">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                    <p className="text-blue-600 font-bold text-sm">{item.info}</p>
                    <p className="text-slate-400 text-xs mt-1 uppercase tracking-wider font-medium">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* PROMO BOX */}
            <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-4xl flex gap-4 items-start shadow-sm">
              <span className="text-2xl animate-pulse">⚡</span>
              <div>
                <div className="font-bold text-emerald-900 mb-1">Free First Consultation</div>
                <div className="text-emerald-700 text-sm leading-relaxed">
                  New users get their first doctor consultation absolutely free. No credit card required.
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: INTERACTIVE FORM CARD */}
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-blue-100 border border-slate-100 relative overflow-hidden">
            {submitted ? (
              <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">🎉</div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Request Received!</h3>
                <p className="text-slate-500 mb-8 leading-relaxed">
                  Thank you, <span className="font-bold text-slate-900">{form.name}</span>! Our healthcare team will reach out to you on <span className="text-blue-600 font-bold">{form.phone}</span> within 2 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-xl font-black text-slate-900 mb-6">Book Free Consultation</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name *</label>
                    <input className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm" name="name" value={form.name} onChange={handleChange} placeholder="Rahul Sharma" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number *</label>
                    <input className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm" type="email" name="email" value={form.email} onChange={handleChange} placeholder="rahul@email.com" />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">City *</label>
                    <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm appearance-none" name="city" value={form.city} onChange={handleChange} required>
                      <option value="">Select city</option>
                      {["Delhi", "Noida", "Ghaziabad", "Greater Noida", "Meerut", "Other"].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Service Needed *</label>
                    <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm appearance-none" name="service" value={form.service} onChange={handleChange} required>
                      <option value="">Select service</option>
                      {["Doctor Consultation", "Lab Tests", "Medicine Delivery", "Health Package", "Emergency Support"].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Message (Optional)</label>
                  <textarea className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm min-h-25" name="message" value={form.message} onChange={handleChange} placeholder="Briefly describe your health needs..." />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? "Processing..." : "🚀 Request Free Consultation"}
                </button>

                <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  🔒 Your information is 100% private and secure.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* --- SERVICE NETWORK (Horizontal Scrolling Ticker on Mobile) --- */}
      <section className="bg-slate-50 py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">Our Service Network</h3>
          <p className="text-slate-500 text-sm mb-10">Available across Delhi NCR and surrounding regions</p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-12 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            {["Delhi NCR", "Noida", "Ghaziabad", "Greater Noida", "Meerut"].map(city => (
              <div key={city} className="flex items-center gap-2 font-black text-slate-700 text-sm whitespace-nowrap">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-sm shadow-emerald-200"></span>
                {city}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}