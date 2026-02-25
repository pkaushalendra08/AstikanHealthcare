// src/pages/Dashboard.jsx
import React, { useState } from 'react';

// --- SHARED UI COMPONENTS ---
const StatusPill = ({ status }) => {
  const map = {
    "Delivered": "bg-emerald-100 text-emerald-600", "Confirmed": "bg-emerald-100 text-emerald-600",
    "Normal": "bg-emerald-100 text-emerald-600", "Active": "bg-emerald-100 text-emerald-600",
    "Processing": "bg-amber-100 text-amber-600", "Pending": "bg-amber-100 text-amber-600",
    "In Transit": "bg-blue-100 text-blue-600", "Refill Due": "bg-rose-100 text-rose-600",
    "High": "bg-rose-100 text-rose-600", "Borderline": "bg-amber-100 text-amber-600"
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${map[status] || "bg-slate-100 text-slate-500"}`}>
      {status}
    </span>
  );
};

const DashCard = ({ title, action, onAction, children }) => (
  <div className="bg-white p-6 rounded-4xl border border-slate-100 shadow-sm mb-6 h-full">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest leading-none">{title}</h3>
      {action && (
        <button onClick={onAction} className="text-xs font-bold text-blue-600 hover:underline cursor-pointer">
          {action}
        </button>
      )}
    </div>
    {children}
  </div>
);

// --- SUB-VIEW COMPONENTS ---

const ViewOverview = ({ setActive }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { label: "Appointments", val: "3", sub: "This week", icon: "📅", bg: "bg-blue-50", nav: "appointments" },
        { label: "Lab Reports", val: "8", sub: "Total tests", icon: "🧪", bg: "bg-emerald-50", nav: "lab" },
        { label: "Medicines", val: "4", sub: "Active", icon: "💊", bg: "bg-amber-50", nav: "medicines" },
        { label: "Health Score", val: "87", sub: "/ 100", icon: "❤️", bg: "bg-rose-50", nav: "records" },
      ].map(card => (
        <div key={card.label} onClick={() => setActive(card.nav)} className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm cursor-pointer hover:shadow-md transition-all active:scale-95">
          <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center text-lg mb-3`}>{card.icon}</div>
          <div className="text-2xl font-black text-slate-900 leading-none mb-1">{card.val}</div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{card.label}</p>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <DashCard title="Recent Activity">
        <div className="space-y-4">
          {[
            { icon: "🧪", text: "CBC Blood Test booked", time: "2h ago", color: "bg-emerald-500" },
            { icon: "💊", text: "Vitamin D3 ordered", time: "5h ago", color: "bg-blue-500" },
            { icon: "📅", text: "Dr. Singh Confirmed", time: "Yesterday", color: "bg-amber-500" },
          ].map((a, i) => (
            <div key={i} className="flex gap-4 items-center p-3 rounded-2xl hover:bg-slate-50 transition-colors">
              <div className={`w-8 h-8 rounded-full ${a.color} text-white flex items-center justify-center text-xs`}>{a.icon}</div>
              <div className="grow">
                <p className="text-sm font-bold text-slate-800 leading-tight">{a.text}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </DashCard>

      <DashCard title="Quick Actions">
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: "🏥", label: "Book Doctor", nav: "appointments" },
            { icon: "🧪", label: "Book Lab", nav: "lab" },
            { icon: "💊", label: "Buy Medicine", nav: "medicines" },
            { icon: "📋", label: "Records", nav: "records" },
          ].map(a => (
            <button key={a.label} onClick={() => setActive(a.nav)} className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-100 hover:border-blue-300 hover:bg-blue-50 transition-all gap-2 group cursor-pointer">
              <span className="text-xl group-hover:scale-110 transition-transform">{a.icon}</span>
              <span className="text-[10px] font-black uppercase text-slate-600 tracking-tighter">{a.label}</span>
            </button>
          ))}
        </div>
      </DashCard>
    </div>
  </div>
);

const ViewAppointments = () => (
  <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
    <h2 className="text-xl font-black text-slate-900 tracking-tight">Your Schedule</h2>
    <div className="grid gap-4">
      {[
        { doc: "Dr. Ananya Sharma", spec: "Cardiologist", time: "Today, 10:30 AM", type: "Video Call", status: "Confirmed" },
        { doc: "Dr. Vikram Sethi", spec: "General Physician", time: "Mar 02, 05:00 PM", type: "In-Clinic", status: "Pending" }
      ].map((app, i) => (
        <div key={i} className="bg-white p-5 rounded-3xl border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-xl shadow-inner">👨‍⚕️</div>
            <div>
              <p className="font-bold text-slate-900 leading-none mb-1">{app.doc}</p>
              <p className="text-xs text-slate-500 font-medium">{app.spec} • {app.type}</p>
            </div>
          </div>
          <div className="flex w-full md:w-auto justify-between md:justify-end items-center gap-6 border-t md:border-t-0 pt-4 md:pt-0 border-slate-50">
            <div className="text-right">
              <p className="text-sm font-black text-slate-900 leading-none mb-1">{app.time}</p>
              <StatusPill status={app.status} />
            </div>
            <button className="p-2 text-slate-400 hover:text-blue-600 cursor-pointer">⋮</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ViewLabResults = () => (
  <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
    <div className="grid gap-4">
      {[
        { test: "Complete Blood Count", date: "Feb 20, 2026", lab: "Dr. Lal PathLabs", status: "Normal" },
        { test: "Lipid Profile", date: "Jan 15, 2026", lab: "SRL Diagnostics", status: "Borderline" }
      ].map((report, i) => (
        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 flex justify-between items-center group hover:border-blue-200 transition-all">
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-lg">🧪</div>
            <div>
              <p className="font-bold text-slate-900 leading-tight">{report.test}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-1">{report.lab} • {report.date}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block"><StatusPill status={report.status} /></div>
            <button className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors cursor-pointer">📥</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ViewMedicines = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-4 duration-500">
    {[
      { name: "Metformin 500mg", dose: "1 tab after dinner", left: "12 days left", progress: 65, status: "Active" },
      { name: "Atorvastatin 10mg", dose: "1 tab before bed", left: "2 days left", progress: 15, status: "Refill Due" }
    ].map((med, i) => (
      <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm relative">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h4 className="font-black text-slate-900 text-lg leading-tight">{med.name}</h4>
            <p className="text-xs text-slate-500 font-medium mt-1">{med.dose}</p>
          </div>
          <StatusPill status={med.status} />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 tracking-widest">
            <span>Pill Inventory</span>
            <span>{med.left}</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-1000 ${med.progress < 20 ? 'bg-rose-500' : 'bg-blue-500'}`} style={{ width: `${med.progress}%` }}></div>
          </div>
        </div>
        <button className="w-full mt-6 py-4 bg-slate-50 text-slate-900 font-black rounded-2xl text-[10px] uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all cursor-pointer active:scale-95">Order Refill</button>
      </div>
    ))}
  </div>
);

const ViewRecords = () => (
  <div className="bg-white p-6 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm animate-in fade-in duration-500">
    <div className="flex justify-between items-center mb-8">
      <h3 className="text-lg font-black text-slate-900 tracking-tight">Medical Vault</h3>
      <button className="bg-slate-900 text-white px-5 py-2 rounded-xl text-xs font-bold cursor-pointer hover:bg-blue-600 transition-colors">Upload New</button>
    </div>
    <div className="divide-y divide-slate-50">
      {[
        { name: "Discharge Summary 2025", size: "2.4 MB", date: "Dec 12, 2025" },
        { name: "X-Ray - Left Chest", size: "8.1 MB", date: "Nov 05, 2025" },
        { name: "Vaccination Cert", size: "0.8 MB", date: "Aug 22, 2025" }
      ].map((file, i) => (
        <div key={i} className="py-5 flex items-center justify-between group">
          <div className="flex gap-4 items-center">
            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">📄</div>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-none mb-1">{file.name}</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{file.date} • {file.size}</p>
            </div>
          </div>
          <button className="text-blue-600 font-black text-[10px] uppercase tracking-widest hover:underline cursor-pointer">View</button>
        </div>
      ))}
    </div>
  </div>
);

const ViewBilling = () => (
  <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Total 2026</p>
        <p className="text-2xl font-black text-slate-900 leading-none">₹14,580</p>
      </div>
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Care+ Savings</p>
        <p className="text-2xl font-black text-emerald-600 leading-none">₹4,200</p>
      </div>
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Active Plan</p>
        <p className="text-2xl font-black text-blue-600 leading-none uppercase tracking-tight">Care+</p>
      </div>
    </div>
    <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <th className="px-8 py-4">Service Description</th>
              <th className="px-8 py-4">Date</th>
              <th className="px-8 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {[
              { service: "Doctor Consultation", date: "Feb 22", amount: "₹499" },
              { service: "Full Body Lab Panel", date: "Feb 18", amount: "₹1,200" },
              { service: "Medicine Order #991", date: "Feb 10", amount: "₹850" }
            ].map((t, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-4 font-bold text-slate-900 text-sm leading-none">{t.service}</td>
                <td className="px-8 py-4 text-slate-500 text-sm font-medium leading-none">{t.date}</td>
                <td className="px-8 py-4 text-right font-black text-slate-900 text-sm leading-none">{t.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const ViewSettings = () => (
  <div className="max-w-2xl bg-white p-6 md:p-10 rounded-[3rem] border border-slate-100 shadow-sm animate-in fade-in duration-500 mx-auto lg:mx-0">
    <h3 className="text-xl font-black text-slate-900 mb-8 tracking-tight">Security & Settings</h3>
    <div className="space-y-6">
      {[
        { label: "Verified Phone", val: "+91 98765 43210" },
        { label: "Login Email", val: "rahul.v@email.com" },
        { label: "Emergency Contact", val: "Sumit Verma" }
      ].map((field, i) => (
        <div key={i} className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{field.label}</label>
          <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="font-bold text-slate-900 text-sm">{field.val}</span>
            <button className="text-blue-600 font-black text-[10px] uppercase tracking-widest cursor-pointer hover:underline">Edit</button>
          </div>
        </div>
      ))}
      <div className="pt-8 border-t border-slate-50 flex flex-col sm:flex-row gap-4">
        <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all cursor-pointer">Save All Changes</button>
        <button className="text-rose-600 font-black text-[10px] uppercase tracking-widest py-4 sm:ml-auto cursor-pointer">Deactivate Account</button>
      </div>
    </div>
  </div>
);

// --- MAIN DASHBOARD EXPORT ---
export default function Dashboard() {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Overview", icon: "🏠" },
    { id: "appointments", label: "Appointments", icon: "📅" },
    { id: "lab", label: "Lab Results", icon: "🧪" },
    { id: "medicines", label: "Medicines", icon: "💊" },
    { id: "records", label: "Records", icon: "📋" },
    { id: "billing", label: "Billing", icon: "💳" },
    { id: "settings", label: "Settings", icon: "⚙️" },
  ];

  const renderActiveView = () => {
    switch (activeItem) {
      case 'dashboard': return <ViewOverview setActive={setActiveItem} />;
      case 'appointments': return <ViewAppointments />;
      case 'lab': return <ViewLabResults />;
      case 'medicines': return <ViewMedicines />;
      case 'records': return <ViewRecords />;
      case 'billing': return <ViewBilling />;
      case 'settings': return <ViewSettings />;
      default: return <ViewOverview setActive={setActiveItem} />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-svh bg-slate-50 relative overflow-x-hidden">

      {/* MOBILE TRIGGER */}
      <div className="lg:hidden flex items-center justify-between p-5 bg-white border-b border-slate-100 sticky top-0 z-50">
        <button onClick={() => setIsSidebarOpen(true)} className="text-2xl p-2 bg-slate-50 rounded-xl cursor-pointer">☰</button>
      </div>

      {/* PERSISTENT SIDEBAR */}
      <aside className={`fixed inset-0 lg:relative lg:translate-x-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-500 z-100 w-72 bg-slate-950 text-slate-400 p-8 flex flex-col h-full lg:sticky lg:top-0`}>
        <div className="flex justify-between items-center mb-10">
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-white text-2xl p-2 cursor-pointer">✕</button>
        </div>

        <nav className="grow space-y-1 overflow-y-auto no-scrollbar">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveItem(item.id); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${activeItem === item.id ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/30' : 'hover:bg-white/5 hover:text-white cursor-pointer'}`}
            >
              <span className="text-lg">{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-8 p-6 bg-blue-600/10 border border-blue-500/20 rounded-4xl text-center shrink-0">
          <div className="text-3xl mb-3">💎</div>
          <p className="text-white font-black text-xs uppercase tracking-widest mb-1 leading-none">Care+ Active</p>
          <p className="text-[9px] font-bold text-blue-400 uppercase tracking-widest leading-none">Renewal: 01 Mar 2026</p>
        </div>
      </aside>

      {/* CONTENT ENGINE */}
      <main className="grow p-5 md:p-10 lg:p-14 max-w-7xl mx-auto w-full relative z-10">

        {/* DYNAMIC HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl lg:text-4xl font-black text-slate-900 leading-[1.1] tracking-tight capitalize mb-2">
              {activeItem === "dashboard" ? "Good Morning, Rahul 👋" : activeItem}
            </h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] leading-none">Wednesday, 25 Feb 2026 • Live Status</p>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            {/* Notification Bell */}
            <div className="w-12 h-12 shrink-0 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors">
              🔔
            </div>

            {/* FULL NAME PROFILE SECTION - Optimized for Mobile */}
            <div className="flex items-center gap-3 bg-white p-2 pr-5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer hover:border-blue-200 transition-all group min-w-0 flex-1 md:flex-none">
              {/* Profile Icon */}
              <div className="w-9 h-9 shrink-0 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xs group-hover:rotate-6 transition-transform">
                RV
              </div>

              {/* Full Name - No longer hidden on mobile */}
              <div className="flex flex-col min-w-0">
                <p className="text-xl font-black text-slate-900 leading-none mb-1 truncate">
                  Rahul Verma
                </p>
                
              </div>
            </div>
          </div>
        </div>

        {/* VIEW RENDERER */}
        <div className="min-h-[50vh]">
          {renderActiveView()}
        </div>
      </main>

      {/* MOBILE OVERLAY BLUR */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-90 lg:hidden animate-in fade-in duration-300"
        />
      )}
    </div>
  );
}