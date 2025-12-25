
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Facebook, Mail, LayoutDashboard, ChevronRight, LogOut, MessageCircle } from 'lucide-react';

// Pages & Components
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import { PortfolioItem, Inquiry, PricingPackage, Testimonial } from './types';
import { INITIAL_PORTFOLIO, MOCK_INQUIRIES, INITIAL_PRICING, TESTIMONIALS } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isAuthOrAdminPage = location.pathname.startsWith('/admin') || location.pathname === '/login';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isAuthOrAdminPage) return null;

  const closeMenu = () => setIsOpen(false);

  const isHomePage = location.pathname === '/' || location.pathname === '';
  const isTransparent = isHomePage && !scrolled;
  
  const textColor = isTransparent ? 'text-white' : 'text-neutral-900';
  const logoColor = isTransparent ? 'text-white' : 'text-neutral-900';
  const borderColor = isTransparent ? 'border-white/30' : 'border-neutral-900';
  const activeColor = 'text-orange-500';

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled 
        ? 'bg-white/95 backdrop-blur-md py-4 shadow-xl' 
        : 'bg-transparent py-8'
      }`}
    >
      {isTransparent && (
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 to-transparent h-32 opacity-100 transition-opacity duration-500"></div>
      )}

      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link 
          to="/" 
          onClick={closeMenu} 
          className={`text-2xl font-serif font-black tracking-[0.1em] transition-colors duration-300 ${logoColor}`}
        >
          LOMBOK<span className="text-orange-500">.</span>PHOTOSHOOT
        </Link>
        
        <div className="hidden md:flex space-x-10 items-center">
          {[
            { name: 'Home', path: '/', hash: '' },
            { name: 'Portfolio', path: '/portfolio', hash: '' },
            { name: 'Services', path: '/', hash: '#services' },
            { name: 'Pricing', path: '/', hash: '#pricing' }
          ].map((item) => {
            const isActive = (location.pathname === item.path && location.hash === item.hash) || 
                             (item.path === '/' && item.hash && location.hash === item.hash);
            
            return (
              <Link 
                key={item.name}
                to={item.hash ? `${item.path}${item.hash}` : item.path}
                className={`text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:text-orange-500 relative group ${
                  isActive ? activeColor : textColor
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-[1px] bg-orange-500 transition-all duration-300 group-hover:w-full ${isActive ? 'w-full' : ''}`}></span>
              </Link>
            );
          })}
          
          <Link 
            to="/login" 
            className={`px-6 py-2 border rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 hover:bg-orange-500 hover:border-orange-500 hover:text-white ${
              isTransparent ? 'border-white text-white' : 'border-neutral-900 text-neutral-900'
            }`}
          >
            Admin
          </Link>
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className={`md:hidden p-2 rounded-full transition-all duration-300 ${
            isTransparent ? 'bg-white/10 text-white' : 'bg-neutral-100 text-neutral-900'
          }`}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-white md:hidden flex flex-col items-center justify-center space-y-8"
          >
            <button onClick={closeMenu} className="absolute top-8 right-8 p-3 bg-neutral-100 rounded-full">
              <X size={28} />
            </button>
            <Link to="/" onClick={closeMenu} className="text-4xl font-serif font-bold text-neutral-900">Home</Link>
            <Link to="/portfolio" onClick={closeMenu} className="text-4xl font-serif font-bold text-neutral-900">Portfolio</Link>
            <Link to="/#services" onClick={closeMenu} className="text-4xl font-serif font-bold text-neutral-900">Services</Link>
            <Link to="/#pricing" onClick={closeMenu} className="text-4xl font-serif font-bold text-neutral-900">Pricing</Link>
            <div className="pt-8 border-t border-neutral-100 w-1/2 flex justify-center">
              <Link to="/login" onClick={closeMenu} className="px-10 py-4 bg-neutral-900 text-white rounded-full font-black uppercase tracking-widest text-[10px]">
                Admin Portal
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  const location = useLocation();
  const isAuthOrAdminPage = location.pathname.startsWith('/admin') || location.pathname === '/login';
  if (isAuthOrAdminPage) return null;

  return (
    <footer className="bg-neutral-900 text-white py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-serif font-bold tracking-tight mb-8">LOMBOK<span className="text-orange-500">.</span>PHOTOSHOOT</h2>
          <p className="text-neutral-400 max-w-sm mb-10 text-lg leading-relaxed font-light">
            Premium visual storytelling based in the heart of Lombok. We don't just take pictures; we capture the soul of the island.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-orange-500 transition-all hover:-translate-y-1"><Instagram size={20} /></a>
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-orange-500 transition-all hover:-translate-y-1"><Facebook size={20} /></a>
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-orange-500 transition-all hover:-translate-y-1"><Mail size={20} /></a>
          </div>
        </div>
        <div>
          <h4 className="font-black uppercase tracking-[0.2em] text-[10px] text-orange-500 mb-8">Navigation</h4>
          <ul className="space-y-4 text-neutral-400 font-medium">
            <li><Link to="/portfolio" className="hover:text-white transition-colors text-sm">Portfolio</Link></li>
            <li><Link to="/#services" className="hover:text-white transition-colors text-sm">Services</Link></li>
            <li><Link to="/#pricing" className="hover:text-white transition-colors text-sm">Pricing</Link></li>
            <li><Link to="/#about" className="hover:text-white transition-colors text-sm">About Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-black uppercase tracking-[0.2em] text-[10px] text-orange-500 mb-8">Contact</h4>
          <ul className="space-y-4 text-neutral-400 font-medium">
            <li className="text-sm">Kuta Mandalika, Central Lombok</li>
            <li className="text-sm">West Nusa Tenggara, ID</li>
            <li className="text-sm">+62 812 3456 7890</li>
            <li className="text-sm">hello@lombokphotoshoot.com</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/5 text-center text-neutral-600 text-[10px] tracking-[0.3em] uppercase font-black">
        &copy; {new Date().getFullYear()} Lombok Photoshoot. All rights reserved.
      </div>
    </footer>
  );
};

const WhatsAppFloat = () => {
  const location = useLocation();
  const isAuthOrAdminPage = location.pathname.startsWith('/admin') || location.pathname === '/login';
  if (isAuthOrAdminPage) return null;

  return (
    <motion.a 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href="https://wa.me/6281234567890" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 p-4 bg-green-500 text-white rounded-full shadow-2xl flex items-center gap-2 group"
    >
      <MessageCircle size={24} />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-bold uppercase tracking-widest text-[10px] pr-2">
        Book Session
      </span>
    </motion.a>
  );
}

const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};

const App: React.FC = () => {
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('portfolio');
    return saved ? JSON.parse(saved) : INITIAL_PORTFOLIO;
  });

  const [inquiries, setInquiries] = useState<Inquiry[]>(() => {
    const saved = localStorage.getItem('inquiries');
    return saved ? JSON.parse(saved) : MOCK_INQUIRIES;
  });

  const [packages, setPackages] = useState<PricingPackage[]>(() => {
    const saved = localStorage.getItem('pricing');
    return saved ? JSON.parse(saved) : INITIAL_PRICING;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('testimonials');
    return saved ? JSON.parse(saved) : TESTIMONIALS;
  });

  useEffect(() => {
    localStorage.setItem('portfolio', JSON.stringify(portfolioItems));
    localStorage.setItem('inquiries', JSON.stringify(inquiries));
    localStorage.setItem('pricing', JSON.stringify(packages));
    localStorage.setItem('testimonials', JSON.stringify(testimonials));
  }, [portfolioItems, inquiries, packages, testimonials]);

  return (
    <HashRouter>
      <ScrollToHash />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home portfolio={portfolioItems} packages={packages} testimonials={testimonials} />} />
              <Route path="/portfolio" element={<Portfolio items={portfolioItems} />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin/*" element={
                <AdminDashboard 
                  portfolio={portfolioItems} 
                  setPortfolio={setPortfolioItems} 
                  inquiries={inquiries}
                  setInquiries={setInquiries}
                  packages={packages}
                  setPackages={setPackages}
                  testimonials={testimonials}
                  setTestimonials={setTestimonials}
                />
              } />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </HashRouter>
  );
};

export default App;
