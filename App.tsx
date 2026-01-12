
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ViewState, Product, Inquiry, Order, User, RFQ, Quote } from './types';
import { FEATURED_COMPANIES, MOCK_PRODUCTS, BADGES, MOCK_INQUIRIES, MOCK_ORDERS, MOCK_RFQS, MOCK_QUOTES } from './constants';

// --- Subcomponents ---

const Header: React.FC<{
  user: User | null,
  onLogout: () => void,
  onAuth: (view: ViewState) => void,
  onHome: () => void,
  onDashboard: () => void
}> = ({ user, onLogout, onAuth, onHome, onDashboard }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 glass border-b border-white/40 z-[90] px-8 flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer group" onClick={onHome}>
        <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
        </div>
        <span className="text-lg font-black tracking-tighter text-slate-900 uppercase">MediTrade</span>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-white/50 px-4 py-1.5 rounded-2xl border border-white">
              <div className="w-7 h-7 bg-slate-900 rounded-full flex items-center justify-center text-[10px] text-white font-bold uppercase">
                {user.name.charAt(0)}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Role: {user.role}</p>
                <p className="text-xs font-bold text-slate-800">{user.name}</p>
              </div>
            </div>
            <button onClick={onDashboard} className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:text-emerald-800">My Console</button>
            <button onClick={onLogout} className="bg-slate-900 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-md">Logout</button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button onClick={() => onAuth(ViewState.LOGIN)} className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-slate-900 px-4">Sign In</button>
            <button onClick={() => onAuth(ViewState.REGISTER)} className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">Get Started</button>
          </div>
        )}
      </div>
    </header>
  );
};

// --- Registration Flow Component ---

const RegistrationFlow: React.FC<{ onComplete: (role: 'buyer' | 'seller') => void, onLogin: () => void }> = ({ onComplete, onLogin }) => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'buyer' | 'seller' | null>(null);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', companyName: '', companyType: 'manufacturer',
    gst: '', drug_license: '', address: '', phone: '', website: '', year_established: '', images: [] as string[]
  });

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const steps = role === 'seller'
    ? ['Account Type', 'Basic Info', 'Company Details', 'Documents', 'Review']
    : ['Account Type', 'Basic Info', 'Company Details'];

  const progress = (step / steps.length) * 100;

  return (

    <div className="w-full max-w-2xl mx-auto flex flex-col justify-center animate-in fade-in zoom-in-95 duration-500 px-4 sm:px-6">
      <div className="glass rounded-[40px] shadow-2xl 
  p-4 sm:p-6 
  w-full 
  relative 
  border-white/60 
  backdrop-blur-xl 
  bg-white/60 
  flex flex-col
  max-h-[85vh]">

        {/* Brand Header */}
        <div className="mb-4 sm:mb-6 text-center">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-1">Join MediTrade</h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Step {step} of {steps.length}: {steps[step - 1]}</p>
        </div>

        {/* Stepper */}
        <div className="mb-4 sm:mb-6">
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden w-full">
            <div className="h-full bg-emerald-500 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* content area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
          {/* Step 1: Role Selection */}
          {step === 1 && (
            <div className="flex justify-center items-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-lg w-full">
                {[
                  { id: 'buyer', label: 'Buyer', desc: 'Sourcing APIs & Generics', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
                  { id: 'seller', label: 'Seller', desc: 'Listing Inventory & Compliance', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' }
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => { setRole(type.id as any); handleNext(); }}
                    className="group relative h-40 sm:h-44 rounded-[28px] bg-white border-2 border-slate-100 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-50/50 transition-all flex flex-col items-center justify-center gap-3 hover:-translate-y-2"
                  >
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={type.icon} /></svg>
                    </div>
                    <div className="text-center">
                      <h3 className="text-lg font-black text-slate-900 mb-0.5 group-hover:text-emerald-700 transition-colors">{type.label}</h3>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{type.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Basic Info */}
          {step === 2 && (
            <div className="max-w-md mx-auto px-2 sm:px-4 space-y-4 sm:space-y-5">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">Company Admin Name</label>
                <input type="text" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 focus:bg-white outline-none transition-all" placeholder="John Doe" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">Corporate Email</label>
                <input type="email" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 focus:bg-white outline-none transition-all" placeholder="admin@company.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">Security Password</label>
                <input type="password" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 focus:bg-white outline-none transition-all" placeholder="••••••••" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
              </div>

            </div>
          )}

          {/* Step 3: Company Details */}
          {step === 3 && (
            <div className="max-w-2xl mx-auto px-2 sm:px-4 space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">Company Name</label>
                  <input type="text" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 outline-none" placeholder="Pharma Corp" value={formData.companyName} onChange={e => setFormData({ ...formData, companyName: e.target.value })} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">Type</label>
                  <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 outline-none" value={formData.companyType} onChange={e => setFormData({ ...formData, companyType: e.target.value })}>
                    <option value="manufacturer">Manufacturer</option>
                    <option value="distributor">Distributor</option>
                    <option value="wholesaler">Wholesaler</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">Website URL</label>
                  <input type="text" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 outline-none" placeholder="https://..." value={formData.website} onChange={e => setFormData({ ...formData, website: e.target.value })} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">Year Est.</label>
                  <input type="number" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 outline-none" placeholder="YYYY" value={formData.year_established} onChange={e => setFormData({ ...formData, year_established: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">GST Number</label>
                  <input type="text" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 outline-none" placeholder="27AAACP1234..." value={formData.gst} onChange={e => setFormData({ ...formData, gst: e.target.value })} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">Drug License No.</label>
                  <input type="text" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 outline-none" placeholder="MH-MZ4-..." value={formData.drug_license} onChange={e => setFormData({ ...formData, drug_license: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block ml-2">Corporate Address</label>
                <textarea className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-2.5 sm:p-3 font-bold text-sm text-slate-900 focus:border-emerald-500 outline-none resize-none h-20" placeholder="123 Business Park..." value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} />
              </div>

            </div>
          )}

          {/* Step 4: Documents */}
          {step === 4 && role === 'seller' && (
            <div className="max-w-2xl mx-auto px-2 sm:px-4 space-y-4 sm:space-y-5">
              <div className="space-y-4">
                {['Drug License (20B/21B)', 'GST Certificate', 'GMP Certificate'].map((doc, idx) => (
                  <div key={idx} className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-emerald-400 hover:bg-emerald-50/20 transition-all cursor-pointer group">
                    <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-emerald-500 shadow-sm flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-900 text-xs sm:text-sm truncate">{doc}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pending Upload</p>
                      </div>
                    </div>
                    <button className="text-[10px] font-black text-emerald-600 uppercase border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-600 hover:text-white transition-colors w-full sm:w-auto flex-shrink-0">Upload</button>
                  </div>
                ))}
              </div>

            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div
          className="
    mt-6
    border-t border-slate-200/60
    bg-white/80 backdrop-blur-xl
    sticky bottom-0
    h-[88px]          /* FIXED HEIGHT FOR ALL STEPS */
    px-2 sm:px-4
    flex items-center
  "
        >
          <div className="w-full grid grid-cols-2 gap-4 items-center">
            {/* BACK / SECONDARY */}
            <div>
              {step > 1 ? (
                <button
                  onClick={handleBack}
                  className="
            flex items-center gap-2
            text-slate-400 hover:text-slate-900
            font-bold uppercase tracking-widest text-xs
            transition
          "
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  Back
                </button>
              ) : (
                <button
                  onClick={onLogin}
                  className="
            text-slate-400 hover:text-slate-900
            font-bold uppercase tracking-widest text-xs
            transition
          "
                >
                  Sign In Instead
                </button>
              )}
            </div>

            {/* PRIMARY ACTION */}
            <div className="flex justify-end">
              {step === 2 && (
                <button
                  onClick={handleNext}
                  className="
            px-6
            bg-slate-900 hover:bg-emerald-600
            text-white
            h-11
            rounded-2xl
            font-extrabold uppercase tracking-widest text-xs
            shadow-xl
            transition-all
          "
                >
                  Next Step
                </button>
              )}

              {step === 3 && (
                <button
                  onClick={() =>
                    role === 'seller' ? handleNext() : onComplete('buyer')
                  }
                  className="
            px-6
            bg-slate-900 hover:bg-emerald-600
            text-white
            h-11
            rounded-2xl
            font-extrabold uppercase tracking-widest text-xs
            shadow-xl
            transition-all
          "
                >
                  {role === 'seller' ? 'Next: Compliance' : 'Complete Registration'}
                </button>
              )}

              {step === 4 && role === 'seller' && (
                <button
                  onClick={() => onComplete('seller')}
                  className="
            px-6
            bg-emerald-600 hover:bg-emerald-700
            text-white
            h-11
            rounded-2xl
            font-extrabold uppercase tracking-widest text-xs
            shadow-xl shadow-emerald-200
            transition-all
          "
                >
                  Submit Application
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LoginForm: React.FC<{ onSwitch: () => void, onSuccess: (user: User) => void }> = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (email === 'buyer@gmail.com' && pass === 'buyer') {
        onSuccess({ id: 'u1', email, name: 'Pharma Buyer Inc', role: 'buyer' });
      } else if (email === 'sell@gmail.com' && pass === '1234') {
        onSuccess({ id: 'u2', email, name: 'Global Supply Ltd', role: 'seller' });
      } else {
        alert("Invalid demo credentials. Use quick buttons below.");
      }
    }, 800);
  };

  const quickLogin = (type: 'buyer' | 'seller') => {
    if (type === 'buyer') {
      setEmail('buyer@gmail.com');
      setPass('buyer');
    } else {
      setEmail('sell@gmail.com');
      setPass('1234');
    }
  };

  return (
    <div className="bg-white rounded-[40px] p-10 shadow-2xl border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-md mx-auto">
      <h2 className="text-2xl font-black text-slate-800 mb-1 tracking-tight">Login</h2>
      <p className="text-slate-500 mb-8 text-xs font-medium uppercase tracking-widest">Global Pharma Access</p>
      <form onSubmit={handleLogin} className="space-y-6">
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
          <input type="password" value={pass} onChange={e => setPass(e.target.value)} required className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold" />
        </div>
        <button type="submit" disabled={loading} className="w-full bg-slate-900 text-white font-black py-5 rounded-[24px] hover:bg-emerald-600 transition-all shadow-2xl uppercase tracking-widest text-xs flex justify-center items-center">
          {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Enter Portal"}
        </button>
        <div className="pt-6 border-t border-slate-100">
          <p className="text-center text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Quick Demo Access</p>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => quickLogin('buyer')} className="py-2.5 rounded-xl border border-slate-200 text-[10px] font-black uppercase text-slate-500 hover:bg-slate-50">Buyer Mode</button>
            <button type="button" onClick={() => quickLogin('seller')} className="py-2.5 rounded-xl border border-slate-200 text-[10px] font-black uppercase text-slate-500 hover:bg-slate-50">Seller Mode</button>
          </div>
        </div>
      </form>
    </div>
  );
};

const OrderDashboard: React.FC<{ orders: Order[] }> = ({ orders }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
    <div className="grid gap-4">
      {orders.map(o => (
        <div key={o.id} className="glass p-6 rounded-[32px] border border-white/60 flex items-center justify-between hover:shadow-xl transition-all">
          <div className="flex gap-5 items-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 font-black text-xs">
              {o.order_number.split('-')[1]}
            </div>
            <div>
              <p className="text-sm font-black text-slate-900 mb-1">{o.product_name}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Qty: {o.quantity} • Date: {o.date}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-black text-slate-900">${o.total_price}</p>
            <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-lg ${o.status === 'shipped' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
              {o.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const InquiryDashboard: React.FC<{ inquiries: Inquiry[] }> = ({ inquiries }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
    <div className="grid gap-4">
      {inquiries.map(i => (
        <div key={i.id} className="glass p-6 rounded-[32px] border border-white/60 hover:shadow-xl transition-all">
          <div className="flex justify-between mb-3">
            <span className="text-[10px] font-black bg-purple-100 text-purple-700 px-3 py-1 rounded-full uppercase tracking-widest">{i.inquiry_type}</span>
            <span className="text-[10px] font-bold text-slate-400">{i.date}</span>
          </div>
          <p className="font-black text-slate-900 mb-2">{i.product_name}</p>
          <p className="text-xs text-slate-600 line-clamp-2 italic">"{i.message}"</p>
        </div>
      ))}
    </div>
  </div>
);

const PostRFQ: React.FC<{ initialProduct?: Product | null, onCancel: () => void, onSuccess: (rfq: RFQ) => void }> = ({ initialProduct, onCancel, onSuccess }) => {
  const [title, setTitle] = useState(initialProduct ? `RFQ for ${initialProduct.brand_name}` : '');
  const [description, setDescription] = useState('');
  const [productName, setProductName] = useState(initialProduct ? initialProduct.generic_name : '');
  const [qty, setQty] = useState(initialProduct ? String(initialProduct.moq) : '');
  const [unit, setUnit] = useState(initialProduct ? initialProduct.moq_unit : 'kg');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !productName || !qty || !deadline) return;

    const newRFQ: RFQ = {
      id: `rfq_${Date.now()}`,
      rfq_number: `RFQ-${Math.floor(Math.random() * 10000)}`,
      buyer_id: 'u1',
      title,
      description,
      products_required: [{ name: productName, quantity: Number(qty), unit }],
      deadline,
      status: 'open',
      visibility: 'public',
      created_at: new Date().toISOString().split('T')[0]
    };
    onSuccess(newRFQ);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300">
      <form onSubmit={handleSubmit} className="bg-white rounded-[40px] p-8 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-300 relative border border-white/50">
        <h3 className="text-2xl font-black text-slate-900 mb-6">Create Requirement</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Requirement Title</label>
            <input value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all" placeholder="e.g. Bulk Paracetamol Requirement" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Product Name</label>
              <input value={productName} onChange={e => setProductName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all" placeholder="Product Name" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Quantity</label>
                <input type="number" value={qty} onChange={e => setQty(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all" placeholder="Qty" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Unit</label>
                <select value={unit} onChange={e => setUnit(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all">
                  <option value="kg">kg</option>
                  <option value="mt">MT</option>
                  <option value="units">Units</option>
                </select>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Description (Optional)</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all min-h-[80px]" placeholder="Additional details..." />
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Deadline</label>
            <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all" />
          </div>
        </div>
        <div className="flex gap-3 mt-8">
          <button type="button" onClick={onCancel} className="flex-1 py-3 text-xs font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 rounded-xl transition-all">Cancel</button>
          <button type="submit" className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all">Post Requirement</button>
        </div>
      </form>
    </div>
  );

};

const SendInquiry: React.FC<{ product: Product, onCancel: () => void, onSuccess: (inq: Inquiry) => void }> = ({ product, onCancel, onSuccess }) => {
  const [message, setMessage] = useState('');
  const [qty, setQty] = useState(String(product.moq));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message || !qty) return;

    const newInquiry: Inquiry = {
      id: `inq_${Date.now()}`,
      inquiry_number: `INQ-${Math.floor(Math.random() * 10000)}`,
      buyer_id: 'u1',
      supplier_id: product.seller || 's1', // distinct logic needed if seller ID is real
      product_name: product.brand_name,
      inquiry_type: 'price_quote',
      message: message + ` (Qty: ${qty} ${product.moq_unit})`,
      status: 'new',
      date: new Date().toISOString().split('T')[0]
    };
    onSuccess(newInquiry);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300">
      <form onSubmit={handleSubmit} className="bg-white rounded-[40px] p-8 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-300 relative border border-white/50">
        <h3 className="text-xl font-black text-slate-900 mb-2">Contact Seller</h3>
        <p className="text-xs font-bold text-slate-500 mb-6">Ref: {product.brand_name}</p>

        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Message</label>
            <textarea value={message} onChange={e => setMessage(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all min-h-[100px]" placeholder="Hi, I'm interested in..." />
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Quantity Required ({product.moq_unit})</label>
            <input type="number" value={qty} onChange={e => setQty(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all" />
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button type="button" onClick={onCancel} className="flex-1 py-3 text-xs font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 rounded-xl transition-all">Cancel</button>
          <button type="submit" className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all">Send Inquiry</button>
        </div>
      </form>
    </div>
  );
};

const SubmitQuote: React.FC<{ rfq: RFQ, onCancel: () => void, onSuccess: (quote: Quote) => void }> = ({ rfq, onCancel, onSuccess }) => {
  const [price, setPrice] = useState('');
  const [validity, setValidity] = useState('30');
  const [terms, setTerms] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!price) return;

    const newQuote: Quote = {
      id: `q_${Date.now()}`,
      rfq_id: rfq.id,
      supplier_id: 'u_seller_1',
      line_items: [{
        product_name: rfq.products_required[0].name,
        quantity: rfq.products_required[0].quantity,
        unit_price: Number(price),
        total: Number(price) * rfq.products_required[0].quantity
      }],
      total_amount: Number(price) * rfq.products_required[0].quantity,
      currency: 'USD',
      validity_days: Number(validity),
      terms,
      status: 'submitted',
      submitted_at: new Date().toISOString().split('T')[0]
    };
    onSuccess(newQuote);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300">
      <form onSubmit={handleSubmit} className="bg-white rounded-[40px] p-8 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-300 relative border border-white/50">
        <h3 className="text-xl font-black text-slate-900 mb-2">Submit Quote</h3>
        <p className="text-xs font-bold text-slate-500 mb-6">Ref: {rfq.rfq_number} • {rfq.title}</p>

        <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-700">{rfq.products_required[0].name}</span>
            <span className="text-xs font-black text-slate-900">{rfq.products_required[0].quantity} {rfq.products_required[0].unit}</span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Unit Price (USD)</label>
            <input type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all" placeholder="e.g. 12.50" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Validity (Days)</label>
            <input type="number" value={validity} onChange={e => setValidity(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Terms & Conditions</label>
            <textarea value={terms} onChange={e => setTerms(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:border-emerald-500 outline-none transition-all min-h-[60px]" placeholder="Payment terms, delivery schedule..." />
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button type="button" onClick={onCancel} className="flex-1 py-3 text-xs font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 rounded-xl transition-all">Cancel</button>
          <button type="submit" className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all">Send Quote</button>
        </div>
      </form>
    </div>
  );
};


const RFQDashboard: React.FC<{ rfqs: RFQ[], onQuote?: (rfq: RFQ) => void, isSeller?: boolean }> = ({ rfqs, onQuote, isSeller }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
    <div className="grid gap-4">
      {rfqs.map(r => (
        <div key={r.id} className="glass p-6 rounded-[32px] border border-white/60 hover:shadow-xl transition-all group">
          <div className="flex justify-between mb-3">
            <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${r.status === 'open' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{r.status}</span>
            <span className="text-[10px] font-bold text-slate-400">Due: {r.deadline}</span>
          </div>
          <p className="font-black text-slate-900 mb-1">{r.title}</p>
          <p className="text-xs text-slate-600 mb-4">{r.description}</p>
          <div className="bg-white/50 rounded-xl p-3 mb-4">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Requirements</p>
            {r.products_required.map((pr, i) => (
              <div key={i} className="flex justify-between text-xs font-bold text-slate-700">
                <span>{pr.name}</span>
                <span>{pr.quantity} {pr.unit}</span>
              </div>
            ))}
          </div>
          {isSeller && r.status === 'open' && (
            <button onClick={() => onQuote?.(r)} className="w-full bg-slate-900 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300">Submit Quote</button>
          )}
        </div>
      ))}
    </div>
  </div>
);

const BuyerConsole: React.FC<{ orders: Order[], inquiries: Inquiry[], rfqs: RFQ[], onPostRFQ: () => void }> = ({ orders, inquiries, rfqs, onPostRFQ }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'enquiries' | 'rfqs' | 'saved'>('overview');

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex gap-4 mb-8 shrink-0 overflow-x-auto pb-2 scrollbar-hide">
        {['overview', 'orders', 'enquiries', 'rfqs', 'saved'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-emerald-600 text-white shadow-lg' : 'bg-white/50 text-slate-500 hover:bg-white'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-grow overflow-y-auto custom-scrollbar pr-4">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
            <div className="glass p-8 rounded-[40px] border-white/60">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Recent Searches</h3>
              <div className="space-y-3">
                {["Dolo 650 Bulk", "Amoxicillin Grade A", "Paracetamol API"].map((s, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white/40 rounded-2xl border border-white/50 cursor-pointer hover:border-emerald-300">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    <span className="text-xs font-bold text-slate-700">{s}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass p-8 rounded-[40px] border-white/60">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Saved Sellers</h3>
              <div className="flex gap-4">
                {FEATURED_COMPANIES.slice(0, 3).map(c => (
                  <div key={c.id} className="flex flex-col items-center gap-2 group cursor-pointer">
                    <img src={c.logo} className="w-12 h-12 rounded-2xl border-2 border-white group-hover:border-emerald-500 transition-all" />
                    <span className="text-[9px] font-black text-slate-500 uppercase">{c.name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-full">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 px-2">Pending Orders</h3>
              <OrderDashboard orders={orders.slice(0, 2)} />
            </div>
          </div>
        )}
        {activeTab === 'orders' && <OrderDashboard orders={orders} />}
        {activeTab === 'enquiries' && <InquiryDashboard inquiries={inquiries} />}
        {activeTab === 'rfqs' && (
          <div className="flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">My Active Posts</h3>
              <button onClick={onPostRFQ} className="bg-slate-900 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg">Post New RFQ</button>
            </div>
            <RFQDashboard rfqs={rfqs} />
          </div>
        )}
        {activeTab === 'saved' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_COMPANIES.map(c => (
              <div key={c.id} className="glass p-6 rounded-[32px] border-white/60 flex items-center gap-6">
                <img src={c.logo} className="w-16 h-16 rounded-[24px]" />
                <div>
                  <p className="font-black text-slate-900 text-sm mb-1">{c.name}</p>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Verified Supplier • {c.rating} ★</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Seller Console Components ---

const SellerCatalog: React.FC<{ products: Product[], onAdd: () => void, onView: (p: Product) => void }> = ({ products, onAdd, onView }) => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="flex justify-between items-center px-2">
      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Live Product Catalog</h3>
      <button onClick={onAdd} className="text-[10px] font-black text-emerald-600 uppercase border border-emerald-100 px-4 py-1.5 rounded-xl hover:bg-emerald-50 transition-all">Add Manual</button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {products.map(p => (
        <div key={p.id} onClick={() => onView(p)} className="glass p-5 rounded-[32px] border-white/60 flex gap-4 hover:shadow-lg transition-all cursor-pointer group">
          <img src={p.images?.[0]} className="w-16 h-16 rounded-2xl object-cover" />
          <div className="flex-grow">
            <p className="font-black text-slate-900 text-sm leading-tight mb-1 group-hover:text-emerald-700 transition-colors">{p.brand_name}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase">{p.generic_name}</p>
            <div className="flex gap-2 mt-2">
              <span className="text-[9px] font-black px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md">Stock: High</span>
              <span className="text-[9px] font-black px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md">Score: 98%</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SellerKYC: React.FC = () => (
  <div className="space-y-8 animate-in fade-in duration-500 glass p-8 rounded-[40px]">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-lg font-black text-slate-900 tracking-tight">Onboarding Completion</h3>
        <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">Status: 85% - Pending Document Review</p>
      </div>
      <div className="w-16 h-16 rounded-full border-4 border-emerald-500 flex items-center justify-center font-black text-xs text-emerald-600">85%</div>
    </div>
    <div className="space-y-4">
      {[
        { name: 'Business License', status: 'verified', date: '2024-01-10' },
        { name: 'GMP Certification', status: 'pending', date: 'Processing' },
        { name: 'Bank Details', status: 'verified', date: '2024-02-15' },
        { name: 'GST Certificate', status: 'verified', date: '2023-11-20' },
        { name: 'Drug License (20B/21B)', status: 'verified', date: '2023-12-05' }
      ].map((doc, idx) => (
        <div key={idx} className="flex items-center justify-between p-4 bg-white/40 border border-white/60 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${doc.status === 'verified' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            <span className="text-xs font-bold text-slate-700">{doc.name}</span>
          </div>
          <span className="text-[10px] font-black text-slate-400 uppercase">{doc.date}</span>
        </div>
      ))}
    </div>

    <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
      <div className="p-4 bg-slate-50 rounded-2xl">
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">GST Number</p>
        <p className="text-xs font-black text-slate-900">27AAACP5678L1Z5</p>
      </div>
      <div className="p-4 bg-slate-50 rounded-2xl">
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Company Type</p>
        <p className="text-xs font-black text-slate-900">Manufacturer</p>
      </div>
    </div>
  </div>
);

const SellerAnalytics: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-500">
    {[
      { label: 'Revenue (MTD)', val: '$42,500', trend: '+12%' },
      { label: 'Enquiry Convert', val: '24%', trend: '+5%' },
      { label: 'Avg Lead Score', val: '8.4/10', trend: 'Stable' }
    ].map((stat, i) => (
      <div key={i} className="glass p-6 rounded-[32px] border-white/60 text-center">
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">{stat.label}</p>
        <p className="text-2xl font-black text-slate-900 tracking-tighter mb-1">{stat.val}</p>
        <p className="text-[10px] font-bold text-emerald-600">{stat.trend}</p>
      </div>
    ))}
  </div>
);

const SellerConsole: React.FC<{ products: Product[], inquiries: Inquiry[], orders: Order[], rfqs: RFQ[], onAddProduct: () => void, onViewProduct: (p: Product) => void, onQuote: (r: RFQ) => void }> = ({ products, inquiries, orders, rfqs, onAddProduct, onViewProduct, onQuote }) => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'enquiries' | 'orders' | 'profile' | 'analytics'>('catalog');

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex gap-3 mb-8 shrink-0 overflow-x-auto pb-2 scrollbar-hide">
        {[
          { id: 'catalog', label: 'My Products' },
          { id: 'enquiries', label: 'Enquiries & RFQs' },
          { id: 'orders', label: 'Orders & Finance' },
          { id: 'profile', label: 'Profile & KYC' },
          { id: 'analytics', label: 'Analytics' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-5 py-2.5 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab.id ? 'bg-slate-900 text-white shadow-lg' : 'bg-white/50 text-slate-500 hover:bg-white'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-grow overflow-y-auto custom-scrollbar pr-4 pb-8">
        {activeTab === 'catalog' && <SellerCatalog products={products} onAdd={onAddProduct} onView={onViewProduct} />}
        {activeTab === 'enquiries' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Direct Inquiries</h3>
              <InquiryDashboard inquiries={inquiries} />
            </div>
            <div className="pt-6 border-t border-slate-100">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Open Market RFQs</h3>
              <RFQDashboard rfqs={rfqs} isSeller={true} onQuote={onQuote} />
            </div>
          </div>
        )}
        {activeTab === 'orders' && (
          <div className="space-y-8">
            <div className="glass p-6 rounded-[32px] border-amber-100 bg-amber-50/20">
              <p className="text-[10px] font-black text-amber-700 uppercase mb-1">ERP SYNC STATUS</p>
              <p className="text-xs font-bold text-slate-600">Last successful sync with NetSuite: 22 mins ago</p>
            </div>
            <OrderDashboard orders={orders} />
          </div>
        )}
        {activeTab === 'profile' && <SellerKYC />}
        {activeTab === 'analytics' && <SellerAnalytics />}
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product, onQuote: (p: Product) => void, isLoggedIn: boolean, onClick: (p: Product) => void }> = ({ product, onQuote, onClick }) => (
  <div onClick={() => onClick(product)} className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 hover:shadow-2xl hover:border-emerald-200 transition-all h-full flex flex-col animate-in fade-in zoom-in-95 duration-500 group cursor-pointer">
    <div className="relative overflow-hidden rounded-[28px] mb-5 aspect-square bg-slate-50">
      <img src={product.images?.[0] || 'https://picsum.photos/seed/pharma/400'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute top-4 right-4 bg-white/95 px-2.5 py-1.5 rounded-xl text-[10px] font-bold text-emerald-600 shadow-md flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
        Verified Seller
      </div>
    </div>
    <div className="flex-grow">
      <h3 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-emerald-700 transition-colors tracking-tight">{product.brand_name}</h3>
      <p className="text-slate-500 text-[12px] font-semibold mb-4">{product.generic_name} ({product.strength})</p>
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
          <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-widest mb-0.5">Min Order</span>
          <span className="text-[11px] font-extrabold text-slate-800">{product.moq} {product.moq_unit}</span>
        </div>
        <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
          <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-widest mb-0.5">Lead Time</span>
          <span className="text-[11px] font-extrabold text-slate-800">{product.lead_time_days} Days</span>
        </div>
      </div>
    </div>
    <div className="flex items-center justify-between pt-5 border-t border-slate-50">
      <div className="flex flex-col">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Unit Price</span>
        <span className="text-slate-950 font-black text-xl tracking-tighter">${product.price_range?.min}</span>
      </div>
      <button onClick={(e) => { e.stopPropagation(); onQuote(product); }} className="bg-emerald-600 text-white px-7 py-3 rounded-2xl font-bold hover:bg-slate-900 transition-all text-[11px] shadow-xl shadow-emerald-50 hover:shadow-slate-200 uppercase tracking-widest flex items-center gap-2">
        Request Quote
      </button>
    </div>
  </div>
);

const ProductOverview: React.FC<{ product: Product | null, onClose: () => void, user: User | null, onRFQ: (p: Product) => void, onInquiry: (p: Product) => void }> = ({ product, onClose, user, onRFQ, onInquiry }) => {
  if (!product) return null;

  const isSeller = user?.role === 'seller';

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300" onClick={onClose}>
      <div className="bg-white rounded-[48px] p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-300 relative border border-white/50" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-all">
          <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <img src={product.images?.[0] || 'https://picsum.photos/seed/pharma/400'} className="w-full aspect-square object-cover rounded-[32px] shadow-lg" />
            <div className="grid grid-cols-3 gap-3">
              {product.images?.slice(1).map((img, i) => (
                <img key={i} src={img} className="w-full aspect-square object-cover rounded-2xl border border-slate-100" />
              ))}
            </div>
          </div>
          <div>
            <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-[10px] font-black uppercase tracking-widest mb-4">Verified Supplier Grade</div>
            <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">{product.brand_name}</h2>
            <p className="text-lg font-bold text-slate-500 mb-6">{product.generic_name} • {product.strength}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Price Range</p>
                <p className="text-xl font-black text-slate-900">${product.price_range.min} - ${product.price_range.max}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">MOQ</p>
                <p className="text-xl font-black text-slate-900">{product.moq} {product.moq_unit}</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Product Specifications</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Dosage Form</span>
                  <span className="font-bold text-slate-900">{product.dosage_form}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Therapeutic Class</span>
                  <span className="font-bold text-slate-900">{product.therapeutic_class}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">Lead Time</span>
                  <span className="font-bold text-slate-900">{product.lead_time_days} days</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-medium">CAS Number</span>
                  <span className="font-bold text-slate-900">{product.cas_number || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AddProduct: React.FC<{ onCancel: () => void, onSuccess: (p: Product) => void }> = ({ onCancel, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<Product>>({
    brand_name: '',
    generic_name: '',
    cas_number: '',
    internal_sku: '',
    dosage_form: 'Tablets',
    strength: '',
    therapeutic_class: '',
    composition: '',
    moq: 100,
    moq_unit: 'Packs',
    lead_time_days: 7,
    price_range: { min: 0, max: 0, currency: 'USD' },
    images: []
  });

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setFormData({ ...formData, images: [url] });
    }
  };

  const submit = () => {
    const newProduct = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'active',
      rating: 5.0,
      seller: 'Pharma Buyer Inc' // In a real app this would be the logged in user
    } as Product;
    onSuccess(newProduct);
  };

  const steps = ['Identities', 'Technical Specs', 'Trade Terms', 'Visuals', 'Review'];
  const progress = Math.round((step / steps.length) * 100);

  return (
    <div className="bg-white rounded-[48px] p-10 h-full flex flex-col shadow-2xl animate-in slide-in-from-left-4 duration-500 overflow-hidden relative">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Add Global Inventory</h2>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
            STEP {step}: {steps[step - 1]}
          </p>
        </div>
        <div className="text-emerald-600 font-black text-lg">{progress}%</div>
      </div>

      <div className="flex gap-2 mb-8">
        {steps.map((_, idx) => {
          const s = idx + 1;
          return <div key={s} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${s <= step ? 'bg-emerald-500' : 'bg-slate-100'}`}></div>
        })}
      </div>

      <div className="flex-grow overflow-y-auto custom-scrollbar pr-4 -mr-4 pb-4">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Brand Name</label>
                <input
                  value={formData.brand_name}
                  onChange={e => setFormData({ ...formData, brand_name: e.target.value })}
                  placeholder="e.g., Dolo 650"
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold placeholder:font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Generic Name (API)</label>
                <input
                  value={formData.generic_name}
                  onChange={e => setFormData({ ...formData, generic_name: e.target.value })}
                  placeholder="e.g., Paracetamol"
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold placeholder:font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">CAS Number</label>
                <input
                  value={formData.cas_number}
                  onChange={e => setFormData({ ...formData, cas_number: e.target.value })}
                  placeholder="103-90-2"
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold placeholder:font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Internal SKU</label>
                <input
                  value={formData.internal_sku}
                  onChange={e => setFormData({ ...formData, internal_sku: e.target.value })}
                  placeholder="REF-4029"
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold placeholder:font-medium"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Dosage Form</label>
                <select
                  value={formData.dosage_form}
                  onChange={e => setFormData({ ...formData, dosage_form: e.target.value })}
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold"
                >
                  <option>Tablets</option>
                  <option>Capsules</option>
                  <option>Injection</option>
                  <option>Syrup</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Strength</label>
                <input
                  value={formData.strength}
                  onChange={e => setFormData({ ...formData, strength: e.target.value })}
                  placeholder="650mg / 10ml"
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold placeholder:font-medium"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Therapeutic Class</label>
              <input
                value={formData.therapeutic_class}
                onChange={e => setFormData({ ...formData, therapeutic_class: e.target.value })}
                placeholder="e.g., Analgesic / Antipyretic"
                className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold placeholder:font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Composition (Active & Inactive)</label>
              <textarea
                value={formData.composition}
                onChange={e => setFormData({ ...formData, composition: e.target.value })}
                placeholder="Full chemical formulation details..."
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm focus:border-emerald-500 outline-none transition-all font-medium h-32 resize-none"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">MOQ</label>
                <input
                  type="number"
                  value={formData.moq}
                  onChange={e => setFormData({ ...formData, moq: Number(e.target.value) })}
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">MOQ Unit</label>
                <input
                  value={formData.moq_unit}
                  onChange={e => setFormData({ ...formData, moq_unit: e.target.value })}
                  placeholder="Packs"
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Price Min</label>
                <input
                  type="number"
                  value={formData.price_range?.min}
                  onChange={e => setFormData({ ...formData, price_range: { ...formData.price_range!, min: Number(e.target.value) } })}
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Price Max</label>
                <input
                  type="number"
                  value={formData.price_range?.max}
                  onChange={e => setFormData({ ...formData, price_range: { ...formData.price_range!, max: Number(e.target.value) } })}
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Currency</label>
                <input
                  value={formData.price_range?.currency}
                  onChange={e => setFormData({ ...formData, price_range: { ...formData.price_range!, currency: e.target.value } })}
                  className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Lead Time (Days)</label>
              <input
                type="number"
                value={formData.lead_time_days}
                onChange={e => setFormData({ ...formData, lead_time_days: Number(e.target.value) })}
                className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 text-sm focus:border-emerald-500 outline-none transition-all font-bold"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500 h-full flex flex-col justify-center">
            <label className="w-full h-64 border-2 border-dashed border-emerald-300 rounded-[32px] bg-emerald-50/30 flex flex-col items-center justify-center cursor-pointer hover:bg-emerald-50 transition-all group relative overflow-hidden">
              {formData.images?.[0] ? (
                <img src={formData.images[0]} className="w-full h-full object-contain p-4" />
              ) : (
                <>
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>
                  <p className="font-black text-slate-700 text-lg">Select Product Image</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Institutional Grade Visuals Only</p>
                </>
              )}
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">System Pre-Verification</h3>
              <p className="text-slate-500 text-xs max-w-sm mx-auto">AI has scanned your technical data. Your inventory is eligible for listing across global nodes.</p>
            </div>

            <div className="bg-slate-50 rounded-[32px] p-6 border border-slate-100 relative overflow-hidden group hover:shadow-lg transition-all">
              <div className="absolute top-4 right-4 text-[9px] font-black text-emerald-600 bg-white px-2 py-1 rounded-lg shadow-sm">VERIFIED</div>
              <div className="flex gap-6 items-center">
                <img src={formData.images?.[0] || 'https://picsum.photos/seed/newprod/200'} className="w-32 h-32 rounded-2xl object-cover shadow-sm bg-white border-2 border-white" />
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Live Preview</p>
                  <h4 className="font-black text-2xl text-slate-900 leading-tight mb-1">{formData.brand_name || 'Untitled Product'}</h4>
                  <p className="text-sm font-bold text-slate-500 mb-2">{formData.generic_name} • {formData.strength}</p>
                  <div className="flex gap-2">
                    <span className="text-[9px] font-black px-2 py-1 bg-emerald-100 text-emerald-700 rounded-md">MOQ: {formData.moq} {formData.moq_unit}</span>
                    <span className="text-[9px] font-black px-2 py-1 bg-slate-200 text-slate-600 rounded-md">LEAD: {formData.lead_time_days} Days</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-200 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Est. Market Price</span>
                  <span className="text-xl font-black text-slate-900">${formData.price_range?.min} - ${formData.price_range?.max} {formData.price_range?.currency}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="pt-6 mt-auto border-t border-slate-100 flex justify-between">
        {step > 1 ? (
          <button onClick={handleBack} className="px-6 py-3 rounded-xl text-[11px] font-black text-slate-500 uppercase hover:bg-slate-100 transition-all">Back</button>
        ) : (
          <button onClick={onCancel} className="px-6 py-3 rounded-xl text-[11px] font-black text-slate-400 uppercase hover:text-red-500 transition-all">Cancel</button>
        )}

        {step < steps.length ? (
          <button onClick={handleNext} className="bg-emerald-100 text-emerald-700 px-8 py-3 rounded-xl text-[11px] font-black uppercase hover:bg-emerald-200 transition-all shadow-lg shadow-emerald-50">Continue</button>
        ) : (
          <button onClick={submit} className="bg-slate-900 text-white px-8 py-3 rounded-xl text-[11px] font-black uppercase hover:bg-emerald-600 transition-all shadow-xl shadow-slate-200">Push to Marketplace</button>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [viewState, setViewState] = useState<ViewState>(ViewState.HERO);
  const [user, setUser] = useState<User | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'ai', message: string }[]>([]); // New state
  const [searchTerm, setSearchTerm] = useState('');
  const [badgeIndex, setBadgeIndex] = useState(0);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS); // Modified to ensure state update
  const [inquiries, setInquiries] = useState<Inquiry[]>(MOCK_INQUIRIES); // Modified to ensure state update
  const [orders] = useState<Order[]>(MOCK_ORDERS);
  const [rfqs, setRfqs] = useState<RFQ[]>(MOCK_RFQS); // New state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null); // New state for modal
  const [showPostRFQ, setShowPostRFQ] = useState(false);
  const [activeQuoteRFQ, setActiveQuoteRFQ] = useState<RFQ | null>(null);
  const [activeRFQProduct, setActiveRFQProduct] = useState<Product | null>(null); // For context-aware RFQ
  const [activeInquiryProduct, setActiveInquiryProduct] = useState<Product | null>(null); // For Contact Seller

  useEffect(() => {
    const timer = setInterval(() => setBadgeIndex(prev => (prev + 1) % BADGES.length), 3000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    // Expanded stop words to handle common user phrasing and generic terms that might break exact matching
    const cleanTerm = term
      .replace(/\b(i want to|i want|buy|find|search|show me|get|look for|searching for|need|medicine|drug|tablet|capsule|pill|pills|tablets|capsules)\b/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    const query = cleanTerm || term; // Fallback to original if everything was removed (unlikely but safe)

    if (!query) return products;

    // Tokenize for better fuzzy matching
    const tokens = query.split(' ').filter(t => t.length > 0);

    return products.filter(p => {
      const productText = `${p.brand_name.toLowerCase()} ${p.generic_name.toLowerCase()} ${p.therapeutic_class?.toLowerCase() || ''}`.trim();

      // 1. Exact phrase match (highest priority implicitly)
      if (productText.includes(query)) return true;

      // 2. Token match: If strict phrase fails, check if ALL significant tokens are present
      // This handles "dolo 650" (phrase match) vs "dolo paracetamol" (token match)
      return tokens.every(token => productText.includes(token));
    });
  }, [searchTerm, products]);

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    setViewState(ViewState.HERO);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const lowerInput = chatInput.toLowerCase();

    // Add user message to history
    setChatHistory(prev => [...prev, { sender: 'user', message: chatInput }]);

    // Command pattern for AI navigation
    if (lowerInput.includes('seller dashboard') || lowerInput.includes('navigate to seller')) {
      if (user?.role === 'seller') {
        setTimeout(() => setChatHistory(prev => [...prev, { sender: 'ai', message: 'Navigating to Seller Dashboard...' }]), 500);
        setViewState(ViewState.SELLER_DASHBOARD);
        setChatInput('');
        return;
      } else {
        alert("Institutional Access Denied. Requires Seller credentials.");
      }
    }

    if (lowerInput.includes('add product') || lowerInput.includes('add inventory') || lowerInput.includes('list item')) {
      if (user?.role === 'seller') {
        setTimeout(() => setChatHistory(prev => [...prev, { sender: 'ai', message: 'Opening Add Product Form...' }]), 500);
        setViewState(ViewState.ADD_PRODUCT);
        // Keep chat input for context if needed or clear it
        // setChatInput(''); 
        return;
      } else if (!user) {
        // alert("Please login as a seller to add products.");
        setViewState(ViewState.LOGIN);
        return;
      } else {
        alert("Buyer accounts cannot list inventory.");
        return;
      }
    }

    setSearchTerm(chatInput);
    if (!lowerInput.includes('dashboard') && !lowerInput.includes('add')) {
      setTimeout(() => setChatHistory(prev => [...prev, { sender: 'ai', message: `Found ${filteredProducts.length} results for "${chatInput}"` }]), 500);
    }
    setViewState(ViewState.BUYER_SEARCH);
  };

  const isAuthView = viewState === ViewState.LOGIN || viewState === ViewState.SIGNUP;

  return (
    <div className="h-screen w-screen pharma-gradient text-slate-900 overflow-hidden flex flex-col">
      <Header
        user={user}
        onLogout={() => { setUser(null); setViewState(ViewState.HERO); setSearchTerm(''); setChatInput(''); setChatHistory([]); }}
        onAuth={setViewState}
        onHome={() => { setViewState(ViewState.HERO); setSearchTerm(''); setChatInput(''); }}
        onDashboard={() => {
          if (!user) setViewState(ViewState.LOGIN);
          else setViewState(user.role === 'seller' ? ViewState.SELLER_DASHBOARD : ViewState.BUYER_DASHBOARD);
        }}
      />

      <main className="flex-grow relative flex items-center justify-center overflow-hidden h-full pt-20 lg:pt-24 pb-6 px-4">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-emerald-400/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>
        <div className={`w-full max-w-7xl mx-auto flex gap-8 h-full items-stretch transition-all duration-700 ${isAuthView || viewState === ViewState.REGISTER ? 'justify-center items-center' : ''}`}>

          {isAuthView ? (
            <LoginForm onSwitch={() => { }} onSuccess={handleAuthSuccess} />
          ) : viewState === ViewState.REGISTER ? (
            <RegistrationFlow
              onLogin={() => setViewState(ViewState.LOGIN)}
              onComplete={(role) => handleAuthSuccess({
                id: 'new_user',
                name: 'New User',
                email: 'user@example.com',
                role: role,
                company: 'New Company'
              })}
            />
          ) : (
            <>
              <div className={`transition-all duration-700 ease-in-out flex flex-col h-full ${viewState === ViewState.HERO ? 'w-full max-w-2xl mx-auto justify-center' : 'w-1/3 min-w-[360px] order-last'}`}>
                {/* Chatbox UI */}
                <div className={`glass p-8 lg:p-10 rounded-[48px] shadow-2xl flex flex-col h-fit border-white/60 relative mx-auto w-full max-w-2xl ${viewState === ViewState.HERO ? ' mt-16' : ' mt-16'}`}>
                  <h1 className={`font-black transition-all duration-500 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent ${viewState === ViewState.HERO ? 'text-4xl lg:text-5xl mb-4 text-center leading-[1.1]' : 'text-2xl mb-2 pl-16 ml-6'}`}>
                    {viewState === ViewState.HERO ? 'How can we help your pharma business?' : 'Riya AI Core'}
                  </h1>

                  <p className="text-slate-500 text-[14px] font-medium leading-relaxed mb-8 text-center px-4">
                    Smart procurement and seamless listing for verified providers.
                  </p>

                  <form onSubmit={handleChatSubmit} className="relative group shrink-0 mb-3">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Search API or List Inventory..."
                      className="w-full px-8 py-5 rounded-[24px] bg-white/70 border border-white/90 focus:border-emerald-500 outline-none pr-16 text-sm shadow-2xl transition-all"
                    />
                    <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white p-3.5 rounded-[20px] hover:bg-emerald-600 shadow-xl transition-all">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </button>
                  </form>

                  <div className="flex justify-center h-6 shrink-0 mb-3">
                    <div key={badgeIndex} className="animate-in slide-in-from-bottom-2 text-emerald-700 flex items-center gap-2 bg-emerald-50/90 px-4 py-1 rounded-full border border-emerald-100/50">
                      <span className="text-[9px] font-black uppercase tracking-widest">{BADGES[badgeIndex]}</span>
                    </div>
                  </div>

                  {viewState === ViewState.HERO ? (
                    <div className="grid grid-cols-4 gap-3 animate-in fade-in slide-in-from-bottom-4 duration-700">
                      <button onClick={() => setViewState(ViewState.BUYER_SEARCH)} className="bg-white/70 p-4 rounded-[28px] border border-white flex flex-col items-center gap-3 hover:border-emerald-400 hover:shadow-2xl transition-all group">
                        <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                        </div>
                        <span className="text-[9px] font-black text-slate-500 group-hover:text-emerald-700 uppercase tracking-widest">Marketplace</span>
                      </button>
                      <button onClick={() => { if (!user) setViewState(ViewState.LOGIN); else setViewState(user.role === 'seller' ? ViewState.SELLER_DASHBOARD : ViewState.BUYER_DASHBOARD); }} className="bg-white/70 p-4 rounded-[28px] border border-white flex flex-col items-center gap-3 hover:border-blue-400 hover:shadow-2xl transition-all group">
                        <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                        </div>
                        <span className="text-[9px] font-black text-slate-500 group-hover:text-blue-700 uppercase tracking-widest">Orders</span>
                      </button>
                      <button onClick={() => { if (!user) setViewState(ViewState.LOGIN); else setViewState(user.role === 'seller' ? ViewState.SELLER_DASHBOARD : ViewState.BUYER_DASHBOARD); }} className="bg-white/70 p-4 rounded-[28px] border border-white flex flex-col items-center gap-3 hover:border-purple-400 hover:shadow-2xl transition-all group">
                        <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
                        </div>
                        <span className="text-[9px] font-black text-slate-500 group-hover:text-purple-700 uppercase tracking-widest">Enquiry</span>
                      </button>
                      <button onClick={() => setViewState(ViewState.ERP_CONNECT)} className="bg-white/70 p-4 rounded-[28px] border border-white flex flex-col items-center gap-3 hover:border-amber-400 hover:shadow-2xl transition-all group">
                        <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
                        </div>
                        <span className="text-[9px] font-black text-slate-500 group-hover:text-amber-700 uppercase tracking-widest">ERP Sync</span>
                      </button>
                    </div>
                  ) : (
                    <div className="mt-auto pt-6 border-t border-slate-100 flex flex-col gap-4">
                      {user && chatHistory.length > 0 && (
                        <div className="flex-grow overflow-y-auto custom-scrollbar max-h-48 space-y-3 mb-4 pr-2">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 sticky top-0 bg-white/80 backdrop-blur-sm">Session History</p>
                          {chatHistory.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                              <div className={`rounded-xl p-3 text-xs max-w-[85%] ${msg.sender === 'user' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>
                                {msg.message}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="p-4 bg-emerald-50/50 rounded-[28px] border border-emerald-100/60 shadow-inner">
                        <p className="text-[10px] font-black text-emerald-600 mb-1 uppercase tracking-widest">Intelligent Context</p>
                        <p className="text-slate-600 text-xs leading-relaxed font-semibold">
                          Authorized session: {user ? `${user.name} (${user.role})` : 'Guest Access'}
                        </p>
                      </div>
                      <button onClick={() => { setViewState(ViewState.HERO); setSearchTerm(''); setChatInput(''); }} className="text-emerald-700 font-black flex items-center gap-3 text-[11px] hover:translate-x-2 transition-all uppercase tracking-widest group">
                        <svg className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                        Main Hub
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {viewState !== ViewState.HERO && (
                <div className="flex-grow flex flex-col h-full animate-in fade-in slide-in-from-left-10 duration-700 overflow-hidden">
                  {viewState === ViewState.ADD_PRODUCT && (
                    <div className="w-full h-full p-4 lg:p-6">
                      <AddProduct
                        onCancel={() => setViewState(ViewState.SELLER_DASHBOARD)}
                        onSuccess={(newProd) => {
                          setProducts(prev => [newProd, ...prev]);
                          setViewState(ViewState.SELLER_DASHBOARD);
                          alert("Product listed successfully!");
                        }}
                      />
                    </div>
                  )}
                  {viewState === ViewState.BUYER_SEARCH && (
                    <div className="flex flex-col h-full w-full">
                      <div className="flex justify-between items-end mb-8 px-4 shrink-0">
                        <div>
                          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Marketplace</h2>
                          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Found {filteredProducts.length} Results</p>
                        </div>
                      </div>
                      <div className="flex-grow overflow-y-auto custom-scrollbar pr-4 pb-12 w-full">
                        {filteredProducts.length > 0 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
                            {filteredProducts.map(p => (
                              <ProductCard key={p.id} product={p} isLoggedIn={!!user} onQuote={() => setActiveRFQProduct(p)} onClick={setSelectedProduct} />
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-[60vh] text-center animate-in fade-in duration-500">
                            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                              <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 mb-2">No matches found</h3>
                            <p className="text-slate-500 font-medium mb-8">Try "{searchTerm}" or check for typos</p>
                            <button
                              onClick={() => setSearchTerm('')}
                              className="text-emerald-600 font-black uppercase tracking-widest text-xs hover:text-emerald-700 hover:underline transition-all"
                            >
                              View all listings
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {viewState === ViewState.BUYER_DASHBOARD && (
                    <div className="flex flex-col h-full overflow-hidden mt-8 lg:mt-12">
                      <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-8 px-4 uppercase">Buyer Dashboard</h2>
                      <BuyerConsole orders={orders} inquiries={inquiries} rfqs={rfqs} onPostRFQ={() => setShowPostRFQ(true)} />
                    </div>
                  )}

                  {viewState === ViewState.SELLER_DASHBOARD && (
                    <div className="flex flex-col h-full overflow-hidden mt-8 lg:mt-12">
                      <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-8 px-4 uppercase">Supplier Dashboard</h2>
                      <SellerConsole
                        products={products}
                        inquiries={inquiries}
                        orders={orders}
                        rfqs={rfqs}
                        onAddProduct={() => setViewState(ViewState.ADD_PRODUCT)}
                        onViewProduct={setSelectedProduct}
                        onQuote={setActiveQuoteRFQ}
                      />
                    </div>
                  )}

                  {/* Modals */}
                  {showPostRFQ && (
                    <PostRFQ onCancel={() => setShowPostRFQ(false)} onSuccess={(newRfq) => {
                      setRfqs(prev => [newRfq, ...prev]);
                      setShowPostRFQ(false);
                    }} />
                  )}

                  {activeQuoteRFQ && (
                    <SubmitQuote rfq={activeQuoteRFQ} onCancel={() => setActiveQuoteRFQ(null)} onSuccess={(quote) => {
                      alert("Quote Submitted Successfully!");
                      setActiveQuoteRFQ(null);
                    }} />
                  )}

                  {viewState === ViewState.ERP_CONNECT && (
                    <div className="flex flex-col h-full items-center justify-center p-8 text-center animate-in zoom-in-95 duration-500">
                      <div className="w-24 h-24 bg-amber-100 rounded-[32px] flex items-center justify-center text-amber-600 mb-8 shadow-2xl">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                      </div>
                      <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">ERP INTEGRATION HUB</h2>
                      <p className="text-slate-500 max-w-md mx-auto mb-10 font-bold text-sm uppercase tracking-widest leading-relaxed">Securely connect your SAP, Oracle, or NetSuite environment for real-time inventory and order synchronization.</p>
                      <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
                        <button className="bg-white border-2 border-slate-100 p-6 rounded-[32px] font-black text-slate-800 hover:border-amber-500 transition-all shadow-lg uppercase text-[10px] tracking-widest">Connect SAP S/4HANA</button>
                        <button className="bg-white border-2 border-slate-100 p-6 rounded-[32px] font-black text-slate-800 hover:border-amber-500 transition-all shadow-lg uppercase text-[10px] tracking-widest">Connect NetSuite</button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

        </div>
      </main>


      <ProductOverview
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        user={user}
        onRFQ={(p) => { setSelectedProduct(null); setActiveRFQProduct(p); }}
        onInquiry={(p) => { setSelectedProduct(null); setActiveInquiryProduct(p); }}
      />

      {/* Modals */}
      {(showPostRFQ || activeRFQProduct) && (
        <PostRFQ
          initialProduct={activeRFQProduct}
          onCancel={() => { setShowPostRFQ(false); setActiveRFQProduct(null); }}
          onSuccess={(newRfq) => {
            setRfqs(prev => [newRfq, ...prev]);
            setShowPostRFQ(false);
            setActiveRFQProduct(null);
            alert("RFQ Posted Successfully!");
          }}
        />
      )}

      {activeInquiryProduct && (
        <SendInquiry
          product={activeInquiryProduct}
          onCancel={() => setActiveInquiryProduct(null)}
          onSuccess={(newInq) => {
            setInquiries(prev => [newInq, ...prev]);
            setActiveInquiryProduct(null);
            alert("Inquiry Sent Successfully to Seller!");
          }}
        />
      )}

      {activeQuoteRFQ && (
        <SubmitQuote rfq={activeQuoteRFQ} onCancel={() => setActiveQuoteRFQ(null)} onSuccess={(quote) => {
          alert("Quote Submitted Successfully!");
          setActiveQuoteRFQ(null);
        }} />
      )}
    </div>
  );
}


