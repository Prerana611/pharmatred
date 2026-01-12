
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ViewState, Product, Inquiry, Order, User } from './types';
import { FEATURED_COMPANIES, MOCK_PRODUCTS, BADGES, MOCK_INQUIRIES, MOCK_ORDERS } from './constants';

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
            <button onClick={() => onAuth(ViewState.SIGNUP)} className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">Get Started</button>
          </div>
        )}
      </div>
    </header>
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
      <h2 className="text-2xl font-black text-slate-800 mb-1 tracking-tight">Institutional Login</h2>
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

const BuyerConsole: React.FC<{ orders: Order[], inquiries: Inquiry[] }> = ({ orders, inquiries }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'enquiries' | 'saved'>('overview');
  
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex gap-4 mb-8 shrink-0 overflow-x-auto pb-2 scrollbar-hide">
        {['overview', 'orders', 'enquiries', 'saved'].map((tab) => (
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
                {FEATURED_COMPANIES.slice(0,3).map(c => (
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

const SellerCatalog: React.FC<{ products: Product[] }> = ({ products }) => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="flex justify-between items-center px-2">
      <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Live Product Catalog</h3>
      <button className="text-[10px] font-black text-emerald-600 uppercase border border-emerald-100 px-4 py-1.5 rounded-xl hover:bg-emerald-50">Add Manual</button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {products.map(p => (
        <div key={p.id} className="glass p-5 rounded-[32px] border-white/60 flex gap-4 hover:shadow-lg transition-all">
          <img src={p.images?.[0]} className="w-16 h-16 rounded-2xl object-cover" />
          <div className="flex-grow">
            <p className="font-black text-slate-900 text-sm leading-tight mb-1">{p.brand_name}</p>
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
        { name: 'Bank Details', status: 'verified', date: '2024-02-15' }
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

const SellerConsole: React.FC<{ products: Product[], inquiries: Inquiry[], orders: Order[] }> = ({ products, inquiries, orders }) => {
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
        {activeTab === 'catalog' && <SellerCatalog products={products} />}
        {activeTab === 'enquiries' && <InquiryDashboard inquiries={inquiries} />}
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

const ProductCard: React.FC<{ product: Product, onQuote: (p: Product) => void, isLoggedIn: boolean }> = ({ product, onQuote }) => (
  <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 hover:shadow-2xl hover:border-emerald-200 transition-all h-full flex flex-col animate-in fade-in zoom-in-95 duration-500 group">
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
      <button onClick={() => onQuote(product)} className="bg-emerald-600 text-white px-7 py-3 rounded-2xl font-bold hover:bg-slate-900 transition-all text-[11px] shadow-xl shadow-emerald-50 hover:shadow-slate-200 uppercase tracking-widest flex items-center gap-2">
        Connect
      </button>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [viewState, setViewState] = useState<ViewState>(ViewState.HERO);
  const [user, setUser] = useState<User | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [badgeIndex, setBadgeIndex] = useState(0);
  const [products] = useState<Product[]>(MOCK_PRODUCTS);
  const [inquiries] = useState<Inquiry[]>(MOCK_INQUIRIES);
  const [orders] = useState<Order[]>(MOCK_ORDERS);

  useEffect(() => {
    const timer = setInterval(() => setBadgeIndex(prev => (prev + 1) % BADGES.length), 3000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const cleanTerm = term
      .replace(/\b(i want to|i want|buy|find|search|show me|get|look for|searching for)\b/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    const query = cleanTerm || term;
    if (!query) return products;
    return products.filter(p => p.generic_name.toLowerCase().includes(query) || p.brand_name.toLowerCase().includes(query));
  }, [searchTerm, products]);

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    setViewState(ViewState.HERO);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const lowerInput = chatInput.toLowerCase();
    
    // Command pattern for AI navigation
    if (lowerInput.includes('seller dashboard') || lowerInput.includes('navigate to seller')) {
      if (user?.role === 'seller') {
        setViewState(ViewState.SELLER_DASHBOARD);
        setChatInput('');
        return;
      } else {
        alert("Institutional Access Denied. Requires Seller credentials.");
      }
    }

    setSearchTerm(chatInput);
    setViewState(ViewState.BUYER_SEARCH);
  };

  const isAuthView = viewState === ViewState.LOGIN || viewState === ViewState.SIGNUP;

  return (
    <div className="h-screen w-screen pharma-gradient text-slate-900 overflow-hidden flex flex-col">
      <Header 
        user={user} 
        onLogout={() => { setUser(null); setViewState(ViewState.HERO); setSearchTerm(''); setChatInput(''); }} 
        onAuth={setViewState} 
        onHome={() => { setViewState(ViewState.HERO); setSearchTerm(''); setChatInput(''); }}
        onDashboard={() => {
          if (!user) setViewState(ViewState.LOGIN);
          else setViewState(user.role === 'seller' ? ViewState.SELLER_DASHBOARD : ViewState.BUYER_DASHBOARD);
        }}
      />
      
      <main className="flex-grow relative flex items-center justify-center overflow-hidden h-full pt-20 lg:pt-24 pb-6 px-4">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-emerald-400/10 rounded-full blur-[100px] -z-10 animate-pulse"></div>
        <div className={`w-full max-w-7xl mx-auto flex gap-8 h-full items-stretch transition-all duration-700 ${isAuthView ? 'justify-center items-center' : ''}`}>
          
          {isAuthView ? (
            <LoginForm onSwitch={() => {}} onSuccess={handleAuthSuccess} />
          ) : (
            <>
              <div className={`transition-all duration-700 ease-in-out flex flex-col h-full ${viewState === ViewState.HERO ? 'w-full max-w-2xl mx-auto justify-center' : 'w-1/3 min-w-[360px]'}`}>
                <div className="glass mt-12 p-8 lg:p-10 rounded-[48px] shadow-2xl flex flex-col h-fit border-white/60 relative mx-auto w-full max-w-2xl">
                  <h1 className={`font-black transition-all duration-500 bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text text-transparent ${viewState === ViewState.HERO ? 'text-4xl lg:text-5xl mb-4 text-center leading-[1.1]' : 'text-2xl mb-2'}`}>
                    {viewState === ViewState.HERO ? 'How can we help your pharma business?' : 'Riya AI Core'}
                  </h1>
                  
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
                      <button onClick={() => { if(!user) setViewState(ViewState.LOGIN); else setViewState(user.role === 'seller' ? ViewState.SELLER_DASHBOARD : ViewState.BUYER_DASHBOARD); }} className="bg-white/70 p-4 rounded-[28px] border border-white flex flex-col items-center gap-3 hover:border-blue-400 hover:shadow-2xl transition-all group">
                        <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                        </div>
                        <span className="text-[9px] font-black text-slate-500 group-hover:text-blue-700 uppercase tracking-widest">Orders</span>
                      </button>
                      <button onClick={() => { if(!user) setViewState(ViewState.LOGIN); else setViewState(user.role === 'seller' ? ViewState.SELLER_DASHBOARD : ViewState.BUYER_DASHBOARD); }} className="bg-white/70 p-4 rounded-[28px] border border-white flex flex-col items-center gap-3 hover:border-purple-400 hover:shadow-2xl transition-all group">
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
                <div className="flex-grow flex flex-col h-full animate-in fade-in slide-in-from-right-10 duration-700 overflow-hidden">
                  {viewState === ViewState.BUYER_SEARCH && (
                    <div className="flex flex-col h-full w-full">
                      <div className="flex justify-between items-end mb-8 px-4 shrink-0">
                        <div>
                          <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Marketplace Index</h2>
                          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Found {filteredProducts.length} Results</p>
                        </div>
                      </div>
                      <div className="flex-grow overflow-y-auto custom-scrollbar pr-4 pb-12 w-full">
                         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
                            {filteredProducts.map(p => (
                              <ProductCard key={p.id} product={p} isLoggedIn={!!user} onQuote={() => {}} />
                            ))}
                         </div>
                      </div>
                    </div>
                  )}

                  {viewState === ViewState.BUYER_DASHBOARD && (
                    <div className="flex flex-col h-full overflow-hidden mt-8 lg:mt-12">
                       <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-8 px-4 uppercase">Buyer Console</h2>
                       <BuyerConsole orders={orders} inquiries={inquiries} />
                    </div>
                  )}

                  {viewState === ViewState.SELLER_DASHBOARD && (
                    <div className="flex flex-col h-full overflow-hidden mt-8 lg:mt-12">
                       <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-8 px-4 uppercase">Supplier Console</h2>
                       <SellerConsole products={products} inquiries={inquiries} orders={orders} />
                    </div>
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
    </div>
  );
}
