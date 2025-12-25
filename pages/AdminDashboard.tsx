
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Settings, 
  Users, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit3, 
  Bell, 
  Search,
  CheckCircle,
  Clock,
  ExternalLink,
  MessageSquare,
  Star,
  X,
  List,
  Menu as MenuIcon
} from 'lucide-react';
import { PortfolioItem, Inquiry, PricingPackage, Category, Testimonial } from '../types';

interface AdminProps {
  portfolio: PortfolioItem[];
  setPortfolio: React.Dispatch<React.SetStateAction<PortfolioItem[]>>;
  inquiries: Inquiry[];
  setInquiries: React.Dispatch<React.SetStateAction<Inquiry[]>>;
  packages: PricingPackage[];
  setPackages: React.Dispatch<React.SetStateAction<PricingPackage[]>>;
  testimonials: Testimonial[];
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
}

const AdminDashboard: React.FC<AdminProps> = ({ 
  portfolio, 
  setPortfolio, 
  inquiries, 
  setInquiries,
  packages,
  setPackages,
  testimonials,
  setTestimonials
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const isAdmin = sessionStorage.getItem('isAdmin');
    if (!isAdmin) navigate('/login');
  }, [navigate]);

  // Close sidebar when route changes on mobile
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location]);

  const handleLogout = () => {
    sessionStorage.removeItem('isAdmin');
    navigate('/login');
  };

  const Sidebar = () => (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-[60] lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <div className={`
        fixed top-0 left-0 h-full w-64 bg-neutral-900 text-white flex flex-col z-[70] transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-8 border-b border-neutral-800 flex justify-between items-center">
          <h1 className="text-xl font-serif font-bold flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shrink-0">
              <ImageIcon size={18} />
            </div>
            <span className="truncate">LOMBOK ADMIN</span>
          </h1>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-neutral-800 rounded-lg">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
          <Link 
            to="/admin" 
            className={`flex items-center gap-3 p-4 rounded-xl transition-all ${location.pathname === '/admin' ? 'bg-orange-500 text-white' : 'hover:bg-neutral-800 text-neutral-400'}`}
          >
            <LayoutDashboard size={20} /> Overview
          </Link>
          <Link 
            to="/admin/portfolio" 
            className={`flex items-center gap-3 p-4 rounded-xl transition-all ${location.pathname === '/admin/portfolio' ? 'bg-orange-500 text-white' : 'hover:bg-neutral-800 text-neutral-400'}`}
          >
            <ImageIcon size={20} /> Portfolio
          </Link>
          <Link 
            to="/admin/inquiries" 
            className={`flex items-center gap-3 p-4 rounded-xl transition-all ${location.pathname === '/admin/inquiries' ? 'bg-orange-500 text-white' : 'hover:bg-neutral-800 text-neutral-400'}`}
          >
            <MessageSquare size={20} /> Inquiries
            {inquiries.filter(i => i.status === 'pending').length > 0 && (
              <span className="ml-auto bg-orange-500 text-xs text-white px-2 py-1 rounded-full">{inquiries.filter(i => i.status === 'pending').length}</span>
            )}
          </Link>
          <Link 
            to="/admin/pricing" 
            className={`flex items-center gap-3 p-4 rounded-xl transition-all ${location.pathname === '/admin/pricing' ? 'bg-orange-500 text-white' : 'hover:bg-neutral-800 text-neutral-400'}`}
          >
            <Settings size={20} /> Pricing
          </Link>
          <Link 
            to="/admin/testimonials" 
            className={`flex items-center gap-3 p-4 rounded-xl transition-all ${location.pathname === '/admin/testimonials' ? 'bg-orange-500 text-white' : 'hover:bg-neutral-800 text-neutral-400'}`}
          >
            <Star size={20} /> Testimonials
          </Link>
        </nav>
        <div className="p-4 border-t border-neutral-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 p-4 w-full rounded-xl hover:bg-red-500/10 text-red-400 transition-all"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>
    </>
  );

  const DashboardOverview = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
        {[
          { label: 'Total Photos', val: portfolio.length },
          { label: 'New Inquiries', val: inquiries.filter(i => i.status === 'pending').length },
          { label: 'Packages', val: packages.length },
          { label: 'Reviews', val: testimonials.length }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 lg:p-6 rounded-2xl shadow-sm border border-neutral-100">
            <p className="text-neutral-400 text-[10px] lg:text-xs font-black uppercase tracking-widest mb-2">{stat.label}</p>
            <h3 className="text-2xl lg:text-3xl font-bold">{stat.val}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 lg:p-8 rounded-3xl shadow-sm border border-neutral-100">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-lg lg:text-xl font-bold">Recent Inquiries</h4>
            <Link to="/admin/inquiries" className="text-orange-500 text-sm font-bold hover:underline">See all</Link>
          </div>
          <div className="space-y-4">
            {inquiries.slice(0, 3).map(i => (
              <div key={i.id} className="flex items-center gap-3 lg:gap-4 p-4 hover:bg-neutral-50 rounded-2xl transition-all border border-neutral-50">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-neutral-100 rounded-full flex items-center justify-center text-neutral-400 shrink-0">
                  <Users size={18} />
                </div>
                <div className="min-w-0">
                  <h5 className="font-bold truncate text-sm lg:text-base">{i.clientName}</h5>
                  <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold truncate">{i.service} • {i.date}</p>
                </div>
                <div className={`ml-auto px-2 lg:px-3 py-1 rounded-full text-[9px] lg:text-[10px] font-black uppercase tracking-widest shrink-0 ${i.status === 'pending' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                  {i.status}
                </div>
              </div>
            ))}
            {inquiries.length === 0 && <p className="text-neutral-400 italic text-center py-4">No inquiries yet.</p>}
          </div>
        </div>

        <div className="bg-white p-6 lg:p-8 rounded-3xl shadow-sm border border-neutral-100">
          <h4 className="text-lg lg:text-xl font-bold mb-6">Latest Portfolio</h4>
          <div className="grid grid-cols-3 gap-3 lg:gap-4">
            {portfolio.slice(0, 6).map(item => (
              <img key={item.id} src={item.url} className="aspect-square object-cover rounded-xl shadow-sm" alt="" />
            ))}
            {portfolio.length === 0 && <p className="col-span-3 text-neutral-400 italic text-center py-4">Portfolio is empty.</p>}
          </div>
        </div>
      </div>
    </div>
  );

  const PortfolioManager = () => {
    const [isAdding, setIsAdding] = useState(false);
    const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
    const [formItem, setFormItem] = useState<Partial<PortfolioItem>>({ category: 'Travel', url: '', title: '', description: '' });

    const handleSave = () => {
      if (!formItem.url || !formItem.title) return;
      
      if (editingItem) {
        setPortfolio(portfolio.map(p => p.id === editingItem.id ? { ...p, ...formItem } as PortfolioItem : p));
      } else {
        const created: PortfolioItem = {
          id: Date.now().toString(),
          url: formItem.url as string,
          title: formItem.title as string,
          category: (formItem.category as Category) || 'Travel',
          description: formItem.description || ''
        };
        setPortfolio([created, ...portfolio]);
      }
      setIsAdding(false);
      setEditingItem(null);
      setFormItem({ category: 'Travel', url: '', title: '', description: '' });
    };

    const handleDelete = (id: string) => {
      if (confirm('Delete this image from portfolio?')) {
        setPortfolio(portfolio.filter(p => p.id !== id));
      }
    };

    const openEdit = (item: PortfolioItem) => {
      setEditingItem(item);
      setFormItem(item);
      setIsAdding(true);
    };

    return (
      <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl lg:text-3xl font-serif font-bold">Portfolio Assets</h2>
          <button 
            onClick={() => {
              setEditingItem(null);
              setFormItem({ category: 'Travel', url: '', title: '', description: '' });
              setIsAdding(true);
            }}
            className="w-full sm:w-auto bg-neutral-900 text-white px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all font-bold shadow-lg"
          >
            <Plus size={20} /> Add New Work
          </button>
        </div>

        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-6 lg:p-8 rounded-3xl shadow-xl border-2 border-orange-500"
          >
            <h3 className="text-lg lg:text-xl font-bold mb-6">{editingItem ? 'Edit Portfolio Item' : 'Add New Portfolio Entry'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Image URL</label>
                <input 
                  type="text" placeholder="https://images.unsplash.com/..."
                  value={formItem.url} onChange={e => setFormItem({...formItem, url: e.target.value})}
                  className="w-full bg-neutral-50 p-4 rounded-xl border outline-none focus:ring-2 ring-orange-200"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Title</label>
                <input 
                  type="text" placeholder="e.g. Tropical Sunset"
                  value={formItem.title} onChange={e => setFormItem({...formItem, title: e.target.value})}
                  className="w-full bg-neutral-50 p-4 rounded-xl border outline-none focus:ring-2 ring-orange-200"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Category</label>
                <select 
                  value={formItem.category} onChange={e => setFormItem({...formItem, category: e.target.value as Category})}
                  className="w-full bg-neutral-50 p-4 rounded-xl border outline-none"
                >
                  <option value="Prewedding">Prewedding</option>
                  <option value="Couple">Couple</option>
                  <option value="Travel">Travel</option>
                  <option value="Family">Family</option>
                  <option value="Drone">Drone</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Description</label>
                <input 
                  type="text" placeholder="Short caption..."
                  value={formItem.description} onChange={e => setFormItem({...formItem, description: e.target.value})}
                  className="w-full bg-neutral-50 p-4 rounded-xl border outline-none"
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
              <button onClick={() => setIsAdding(false)} className="px-6 py-3 font-bold text-neutral-400 order-2 sm:order-1">Cancel</button>
              <button onClick={handleSave} className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold shadow-lg order-1 sm:order-2 active:scale-95">
                {editingItem ? 'Update Portfolio' : 'Save Portfolio'}
              </button>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portfolio.map(item => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden shadow-sm group border border-neutral-100 hover:shadow-xl transition-all relative">
              <div className="h-56 lg:h-64 relative">
                <img src={item.url} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button onClick={() => openEdit(item)} className="p-3 bg-white text-neutral-900 rounded-full hover:bg-orange-500 hover:text-white transition-all shadow-md">
                    <Edit3 size={18} />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-3 bg-white text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all shadow-md">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">{item.category}</span>
                </div>
                <h4 className="text-lg lg:text-xl font-serif font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-neutral-500 line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const InquiriesManager = () => {
    const toggleStatus = (id: string) => {
      setInquiries(inquiries.map(i => {
        if (i.id === id) {
          const nextStatus: Inquiry['status'] = i.status === 'pending' ? 'responded' : 'pending';
          return { ...i, status: nextStatus };
        }
        return i;
      }));
    };

    const deleteInquiry = (id: string) => {
      if (confirm('Archive and remove this inquiry?')) {
        setInquiries(inquiries.filter(i => i.id !== id));
      }
    };

    return (
      <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
        <h2 className="text-2xl lg:text-3xl font-serif font-bold">Booking Inquiries</h2>
        <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead className="bg-neutral-50 border-b">
              <tr>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">Client</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">Service</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">Date</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">Status</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {inquiries.map(inq => (
                <tr key={inq.id} className="hover:bg-neutral-50 transition-all group">
                  <td className="p-6">
                    <p className="font-bold">{inq.clientName}</p>
                    <p className="text-xs text-neutral-400">{inq.email}</p>
                  </td>
                  <td className="p-6 text-sm font-medium">{inq.service}</td>
                  <td className="p-6 text-sm text-neutral-500">{inq.date}</td>
                  <td className="p-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${inq.status === 'pending' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                      {inq.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => toggleStatus(inq.id)}
                        className="p-2 hover:bg-neutral-100 rounded-lg text-neutral-400 hover:text-orange-500 transition-all"
                      >
                        {inq.status === 'pending' ? <CheckCircle size={20} /> : <Clock size={20} />}
                      </button>
                      <button 
                        onClick={() => deleteInquiry(inq.id)}
                        className="p-2 hover:bg-red-50 rounded-lg text-neutral-400 hover:text-red-500 transition-all"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {inquiries.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-neutral-400 italic">No inquiries received yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const PricingManager = () => {
    const [isAdding, setIsAdding] = useState(false);
    const [editingPkg, setEditingPkg] = useState<PricingPackage | null>(null);
    const [formPkg, setFormPkg] = useState<Partial<PricingPackage>>({ name: '', price: '', duration: '', features: [], isPopular: false });
    const [featuresText, setFeaturesText] = useState('');

    const handleSave = () => {
      if (!formPkg.name || !formPkg.price) return;
      const features = featuresText.split('\n').map(f => f.trim()).filter(f => f.length > 0);
      
      if (editingPkg) {
        setPackages(packages.map(p => p.id === editingPkg.id ? { ...p, ...formPkg, features } as PricingPackage : p));
      } else {
        const created: PricingPackage = {
          id: Date.now().toString(),
          name: formPkg.name as string,
          price: formPkg.price as string,
          duration: formPkg.duration as string,
          features: features,
          isPopular: formPkg.isPopular || false
        };
        setPackages([...packages, created]);
      }
      setIsAdding(false);
      setEditingPkg(null);
      setFeaturesText('');
    };

    const deletePkg = (id: string) => {
      if (confirm('Delete this package?')) {
        setPackages(packages.filter(p => p.id !== id));
      }
    };

    const startEdit = (pkg: PricingPackage) => {
      setEditingPkg(pkg);
      setFormPkg(pkg);
      setFeaturesText(pkg.features.join('\n'));
      setIsAdding(true);
    };

    return (
      <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl lg:text-3xl font-serif font-bold">Pricing Packages</h2>
          <button 
            onClick={() => {
              setEditingPkg(null);
              setFormPkg({ name: '', price: '', duration: '', features: [], isPopular: false });
              setFeaturesText('');
              setIsAdding(true);
            }}
            className="w-full sm:w-auto bg-neutral-900 text-white px-6 py-3 rounded-full flex items-center justify-center gap-2 font-bold shadow-lg"
          >
            <Plus size={20} /> Add New Package
          </button>
        </div>

        {isAdding && (
          <div className="bg-white p-6 lg:p-8 rounded-3xl shadow-xl border-2 border-orange-500">
            <h3 className="text-lg lg:text-xl font-bold mb-6">{editingPkg ? 'Edit Package' : 'Create New Package'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-6">
              <input type="text" placeholder="Package Name" value={formPkg.name} onChange={e => setFormPkg({...formPkg, name: e.target.value})} className="bg-neutral-50 p-4 rounded-xl border outline-none" />
              <input type="text" placeholder="Price String" value={formPkg.price} onChange={e => setFormPkg({...formPkg, price: e.target.value})} className="bg-neutral-50 p-4 rounded-xl border outline-none" />
              <input type="text" placeholder="Duration" value={formPkg.duration} onChange={e => setFormPkg({...formPkg, duration: e.target.value})} className="bg-neutral-50 p-4 rounded-xl border outline-none" />
            </div>
            
            <div className="space-y-2 mb-6">
              <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Features (one per line)</label>
              <textarea 
                value={featuresText}
                onChange={e => setFeaturesText(e.target.value)}
                placeholder="100 Edited Photos&#10;Drone Highlights"
                className="w-full bg-neutral-50 p-4 rounded-xl border outline-none h-32 font-mono text-sm"
              />
            </div>

            <div className="flex items-center gap-4 mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={formPkg.isPopular} onChange={e => setFormPkg({...formPkg, isPopular: e.target.checked})} className="w-5 h-5 accent-orange-500" />
                <span className="font-bold text-sm">Most Popular</span>
              </label>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
              <button onClick={() => setIsAdding(false)} className="px-6 py-3 font-bold text-neutral-400 order-2 sm:order-1">Cancel</button>
              <button onClick={handleSave} className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold order-1 sm:order-2">
                {editingPkg ? 'Update Package' : 'Save Package'}
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {packages.map(pkg => (
            <div key={pkg.id} className={`p-6 lg:p-8 rounded-3xl border relative ${pkg.isPopular ? 'border-orange-500 bg-orange-50/30' : 'border-neutral-100 bg-white shadow-sm'}`}>
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl lg:text-2xl font-serif font-bold truncate">{pkg.name}</h4>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(pkg)} className="p-2 hover:bg-white rounded-full text-neutral-400 hover:text-orange-500 shadow-sm transition-all"><Edit3 size={16} /></button>
                  <button onClick={() => deletePkg(pkg.id)} className="p-2 hover:bg-white rounded-full text-neutral-400 hover:text-red-500 shadow-sm transition-all"><Trash2 size={16} /></button>
                </div>
              </div>
              <p className="text-2xl lg:text-3xl font-bold mb-2">{pkg.price}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-6">{pkg.duration}</p>
              <ul className="space-y-3">
                {pkg.features.map((f, i) => <li key={i} className="text-xs lg:text-sm flex items-center gap-2 font-light"><CheckCircle size={14} className="text-green-500 shrink-0" /> <span className="truncate">{f}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const TestimonialsManager = () => {
    const [isAdding, setIsAdding] = useState(false);
    const [editingTest, setEditingTest] = useState<Testimonial | null>(null);
    const [formInp, setFormInp] = useState<Partial<Testimonial>>({ name: '', text: '', rating: 5, location: '' });

    const handleSave = () => {
      if (!formInp.name || !formInp.text) return;

      if (editingTest) {
        setTestimonials(testimonials.map(t => t.id === editingTest.id ? { ...t, ...formInp } as Testimonial : t));
      } else {
        const created: Testimonial = {
          id: Date.now().toString(),
          name: formInp.name as string,
          text: formInp.text as string,
          rating: formInp.rating || 5,
          location: formInp.location || 'Global'
        };
        setTestimonials([created, ...testimonials]);
      }
      setIsAdding(false);
      setEditingTest(null);
      setFormInp({ name: '', text: '', rating: 5, location: '' });
    };

    const deleteTest = (id: string) => {
      if (confirm('Delete review?')) {
        setTestimonials(testimonials.filter(it => it.id !== it.id));
      }
    };

    const startEdit = (t: Testimonial) => {
      setEditingTest(t);
      setFormInp(t);
      setIsAdding(true);
    };

    return (
      <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl lg:text-3xl font-serif font-bold">Client Reviews</h2>
          <button 
            onClick={() => {
              setEditingTest(null);
              setFormInp({ name: '', text: '', rating: 5, location: '' });
              setIsAdding(true);
            }} 
            className="w-full sm:w-auto bg-neutral-900 text-white px-6 py-3 rounded-full flex items-center justify-center gap-2 font-bold shadow-lg"
          >
            <Plus size={20} /> Add Review
          </button>
        </div>

        {isAdding && (
          <div className="bg-white p-6 lg:p-8 rounded-3xl shadow-xl border-2 border-orange-500">
            <h3 className="text-lg lg:text-xl font-bold mb-6">{editingTest ? 'Edit Review' : 'New Review'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mb-6">
              <input type="text" placeholder="Client Name" value={formInp.name} onChange={e => setFormInp({...formInp, name: e.target.value})} className="bg-neutral-50 p-4 rounded-xl border outline-none" />
              <input type="text" placeholder="Location" value={formInp.location} onChange={e => setFormInp({...formInp, location: e.target.value})} className="bg-neutral-50 p-4 rounded-xl border outline-none" />
              <textarea placeholder="The Review..." value={formInp.text} onChange={e => setFormInp({...formInp, text: e.target.value})} className="md:col-span-2 bg-neutral-50 p-4 rounded-xl border outline-none h-32" />
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Rating</span>
                <div className="flex gap-1 lg:gap-2">
                  {[1, 2, 3, 4, 5].map(v => (
                    <button 
                      key={v}
                      type="button"
                      onClick={() => setFormInp({...formInp, rating: v})}
                      className={`w-8 h-8 lg:w-10 lg:h-10 rounded-lg flex items-center justify-center transition-all ${formInp.rating === v ? 'bg-orange-500 text-white' : 'bg-neutral-100 text-neutral-400'}`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
              <button onClick={() => setIsAdding(false)} className="px-6 py-3 font-bold text-neutral-400 order-2 sm:order-1">Cancel</button>
              <button onClick={handleSave} className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold order-1 sm:order-2">
                {editingTest ? 'Update' : 'Post'} Review
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6">
          {testimonials.map(t => (
            <div key={t.id} className="bg-white p-6 lg:p-8 rounded-3xl border border-neutral-100 flex flex-col sm:flex-row justify-between items-start gap-6 group hover:shadow-lg transition-all relative">
              <div className="flex-grow">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} className="fill-orange-500 text-orange-500" />)}
                </div>
                <p className="text-base lg:text-lg italic mb-6 leading-relaxed font-light">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-neutral-100 rounded-full flex items-center justify-center font-bold text-orange-500 shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h5 className="font-bold text-neutral-900 truncate">{t.name}</h5>
                    <p className="text-neutral-400 text-[10px] font-black tracking-widest uppercase truncate">{t.location}</p>
                  </div>
                </div>
              </div>
              <div className="flex sm:flex-col gap-2 w-full sm:w-auto border-t sm:border-0 pt-4 sm:pt-0">
                <button 
                  onClick={() => startEdit(t)} 
                  className="flex-1 sm:flex-none p-3 text-neutral-400 hover:text-orange-500 hover:bg-orange-50 rounded-full transition-all flex items-center justify-center"
                >
                  <Edit3 size={20} />
                </button>
                <button 
                  onClick={() => deleteTest(t.id)} 
                  className="flex-1 sm:flex-none p-3 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all flex items-center justify-center"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
          {testimonials.length === 0 && <p className="text-center text-neutral-400 italic py-12">No client reviews yet.</p>}
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-neutral-50 overflow-x-hidden">
      <Sidebar />
      <div className={`flex-grow transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-64'}`}>
        <header className="flex justify-between items-center p-6 lg:p-12 pb-6 lg:pb-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 bg-white rounded-xl shadow-sm border border-neutral-100 text-neutral-600 active:scale-95"
            >
              <MenuIcon size={24} />
            </button>
            <div className="relative hidden md:block w-64 lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-white border-0 py-3 pl-12 pr-4 rounded-xl shadow-sm outline-none focus:ring-2 ring-orange-500/20 transition-all" 
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 lg:gap-6">
            <button className="relative p-2 text-neutral-400 hover:text-neutral-900 transition-all">
              <Bell size={24} />
              {inquiries.filter(i => i.status === 'pending').length > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-neutral-50 rounded-full"></span>
              )}
            </button>
            <div className="flex items-center gap-3 lg:gap-4 lg:pl-6 lg:border-l border-neutral-200">
              <div className="text-right hidden sm:block">
                <p className="font-black text-[10px] uppercase tracking-widest text-neutral-900 leading-none mb-1">Andi Lombok</p>
                <p className="text-[10px] text-neutral-400 uppercase tracking-[0.2em] leading-none">Photographer</p>
              </div>
              <img src="https://picsum.photos/seed/admin/100" className="w-10 h-10 rounded-full border-2 border-white shadow-md shrink-0" alt="" />
            </div>
          </div>
        </header>

        <main className="p-6 lg:p-12 pt-6">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route index element={<DashboardOverview />} />
              <Route path="portfolio" element={<PortfolioManager />} />
              <Route path="inquiries" element={<InquiriesManager />} />
              <Route path="pricing" element={<PricingManager />} />
              <Route path="testimonials" element={<TestimonialsManager />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
