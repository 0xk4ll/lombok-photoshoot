
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
// Fixed: Added 'X' to lucide-react imports to resolve the error on line 120
import { Lock, User, ArrowLeft, Zap, X } from 'lucide-react';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (username === 'admin' && password === 'lombok2024') {
      sessionStorage.setItem('isAdmin', 'true');
      navigate('/admin');
    } else {
      setError('Invalid credentials. Use admin / lombok2024');
    }
  };

  const quickLogin = () => {
    setUsername('admin');
    setPassword('lombok2024');
    setError('');
    sessionStorage.setItem('isAdmin', 'true');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4 lg:p-12 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-100/50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neutral-200/50 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 -z-10"></div>

      <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Branding Side (Hidden on Mobile) */}
        <div className="hidden lg:flex flex-col justify-center space-y-8 animate-in slide-in-from-left-8 duration-700">
          <Link to="/" className="text-4xl font-serif font-black tracking-[0.2em] text-neutral-900">
            LOMBOK<span className="text-orange-500">.</span>PHOTOSHOOT
          </Link>
          <div className="space-y-4">
            <h2 className="text-6xl font-serif leading-tight">Professional <br /><span className="text-orange-500">Dashboard</span></h2>
            <p className="text-xl text-neutral-500 font-light max-w-md">Manage your island photography portfolio, handle inquiries, and track your business from one elegant interface.</p>
          </div>
          <div className="pt-8">
            <Link to="/" className="inline-flex items-center gap-2 text-neutral-600 hover:text-orange-500 transition-colors font-bold uppercase tracking-widest text-xs">
              <ArrowLeft size={16} /> Back to Public Website
            </Link>
          </div>
        </div>

        {/* Login Card */}
        <div className="flex justify-center lg:justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-8 lg:p-12 relative border border-white"
          >
            {/* Mobile Header */}
            <div className="lg:hidden mb-10 flex flex-col items-center">
              <Link to="/" className="text-xl font-serif font-black tracking-widest mb-8">
                LOMBOK<span className="text-orange-500">.</span>PHOTOSHOOT
              </Link>
            </div>

            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-orange-500 rounded-b-full"></div>
            
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center mx-auto mb-6 rotate-12">
                <Lock className="text-orange-500 -rotate-12" size={32} />
              </div>
              <h1 className="text-3xl font-serif font-bold text-neutral-900">Admin Portal</h1>
              <p className="text-neutral-400 mt-2 text-sm uppercase tracking-widest font-bold">Secure Access</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Username</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-400 group-focus-within:text-orange-500 transition-colors">
                    <User size={18} />
                  </div>
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-neutral-50 border-0 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-orange-500/20 focus:bg-white transition-all text-neutral-900 placeholder:text-neutral-300 shadow-inner"
                    placeholder="admin"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-400 group-focus-within:text-orange-500 transition-colors">
                    <Lock size={18} />
                  </div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-neutral-50 border-0 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-orange-500/20 focus:bg-white transition-all text-neutral-900 placeholder:text-neutral-300 shadow-inner"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 text-red-500 text-[11px] font-bold text-center py-4 px-4 rounded-2xl border border-red-100 flex items-center justify-center gap-2"
                >
                  {/* Fixed: X is now correctly imported and available here */}
                  <X size={14} className="shrink-0" /> {error}
                </motion.div>
              )}

              <div className="space-y-4 pt-4">
                <button 
                  type="submit"
                  className="w-full bg-neutral-900 text-white py-5 rounded-2xl font-bold hover:bg-neutral-800 transition-all shadow-xl active:scale-95"
                >
                  Sign In
                </button>
                
                <button 
                  type="button"
                  onClick={quickLogin}
                  className="w-full bg-white text-orange-600 py-5 rounded-2xl font-bold hover:bg-orange-50 transition-all flex items-center justify-center gap-2 border-2 border-orange-100 shadow-sm"
                >
                  <Zap size={18} className="fill-orange-500/10" /> Quick Demo Access
                </button>
              </div>
            </form>

            <div className="lg:hidden mt-10 pt-6 border-t border-neutral-100 text-center">
              <Link to="/" className="text-neutral-400 hover:text-neutral-900 transition-colors text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                <ArrowLeft size={14} /> Back to site
              </Link>
            </div>
            
            <p className="mt-8 text-center text-neutral-400 text-[9px] font-black uppercase tracking-[0.3em]">
              Authorized Personnel Only
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
