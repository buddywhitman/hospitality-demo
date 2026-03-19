
import React, { useState } from 'react';
import { User, Lock, ArrowRight, Building2, Phone, Mail, Globe, Chrome, Rocket } from 'lucide-react';
import { BrandingConfig } from '../types';
import NotFound from './NotFound';

interface LoginProps {
  onLogin: (role: 'admin' | 'staff') => void;
  branding: BrandingConfig;
}

const Login: React.FC<LoginProps> = ({ onLogin, branding }) => {
  const [activeMethod, setActiveMethod] = useState<'email' | 'phone'>('email');
  const [clientId, setClientId] = useState('demo-hotel');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [show404, setShow404] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAuthFlow('staff');
  };

  const handleAuthFlow = (role: 'admin' | 'staff') => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        if (role === 'admin') {
            onLogin('admin');
        } else {
            // Mock check
            if (email.includes('admin')) onLogin('admin');
            else onLogin('staff');
        }
      }, 800);
  };

  if (show404) {
      return <NotFound onGoHome={() => setShow404(false)} />;
  }

  return (
    <div className="h-[100dvh] w-full bg-[#050505] overflow-hidden relative font-sans text-slate-200">
        
        {/* Background Layer (Static) */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] pointer-events-none"></div>
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] pointer-events-none"></div>

        {/* Scrolling Container */}
        <div className="w-full h-full">
            {/* SECTION 1: LOGIN HERO */}
            <div className="h-[100dvh] w-full flex flex-col relative overflow-y-auto custom-scrollbar">
                <div className="flex-1 flex items-center justify-center p-4 min-h-[600px]">
                    <div className="relative z-10 w-full max-w-md">
                        <div className="glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl">
                        
                        {/* Header */}
                        <div className="text-center mb-6">
                            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-600/20">
                            {branding.logoUrl ? (
                                <img src={branding.logoUrl} alt="Logo" className="w-full h-full object-cover rounded-2xl" />
                            ) : (
                                <span className="text-white font-bold text-xl">{branding.appName.charAt(0)}</span>
                            )}
                            </div>
                            <h1 className="text-2xl font-bold text-white tracking-tight">{branding.appName}</h1>
                            <p className="text-slate-400 text-sm mt-1">Hospitality Operations Portal</p>
                        </div>

                        {/* Explore Demo Button */}
                        <button 
                            onClick={() => handleAuthFlow('admin')}
                            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 transition transform hover:scale-[1.02] mb-5 border border-emerald-500/20"
                        >
                            <Rocket size={18} /> Explore Demo as Admin
                        </button>

                        <div className="flex items-center gap-3 mb-5">
                            <div className="h-[1px] bg-white/10 flex-1"></div>
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Or Sign In</span>
                            <div className="h-[1px] bg-white/10 flex-1"></div>
                        </div>

                        {/* Login Methods Tabs */}
                        <div className="flex p-1 bg-slate-900/50 rounded-xl mb-5 border border-white/5">
                            <button 
                            onClick={() => setActiveMethod('email')}
                            className={`flex-1 py-2 text-xs font-medium rounded-lg transition flex items-center justify-center gap-2 ${activeMethod === 'email' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                            >
                            <Mail size={14} /> Email
                            </button>
                            <button 
                            onClick={() => setActiveMethod('phone')}
                            className={`flex-1 py-2 text-xs font-medium rounded-lg transition flex items-center justify-center gap-2 ${activeMethod === 'phone' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                            >
                            <Phone size={14} /> Phone
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-3">
                            {/* Client ID (Multi-tenant) */}
                            <div className="relative group">
                                <Building2 className="absolute left-3 top-3 text-slate-500 group-focus-within:text-blue-400 transition" size={16} />
                                <input 
                                type="text" 
                                value={clientId}
                                onChange={(e) => setClientId(e.target.value)}
                                placeholder="Client ID (e.g. hotel-slug)" 
                                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-blue-500 outline-none transition"
                                />
                            </div>

                            {/* Credentials */}
                            {activeMethod === 'email' ? (
                                <div className="relative group">
                                    <User className="absolute left-3 top-3 text-slate-500 group-focus-within:text-blue-400 transition" size={16} />
                                    <input 
                                    type="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@property.com" 
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-blue-500 outline-none transition"
                                    />
                                </div>
                            ) : (
                                <div className="relative group">
                                    <Phone className="absolute left-3 top-3 text-slate-500 group-focus-within:text-blue-400 transition" size={16} />
                                    <input 
                                    type="tel" 
                                    placeholder="+91 99999 00000" 
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-blue-500 outline-none transition"
                                    />
                                </div>
                            )}

                            <div className="relative group">
                                <Lock className="absolute left-3 top-3 text-slate-500 group-focus-within:text-blue-400 transition" size={16} />
                                <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••" 
                                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-blue-500 outline-none transition"
                                required={activeMethod === 'email'}
                                />
                            </div>

                            <div className="flex justify-end">
                                <button type="button" onClick={() => setShow404(true)} className="text-[10px] text-blue-400 hover:text-blue-300 transition">Forgot Password?</button>
                            </div>

                            <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-medium shadow-lg shadow-blue-900/30 flex items-center justify-center gap-2 transition transform hover:scale-[1.02]"
                            >
                            {isLoading ? (
                                <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full"></span>
                            ) : (
                                <>Login <ArrowRight size={18} /></>
                            )}
                            </button>
                        </form>

                        {/* Social / Divider */}
                        <div className="mt-5 pt-5 border-t border-white/5 grid grid-cols-2 gap-3">
                            <button onClick={() => setShow404(true)} className="flex items-center justify-center gap-2 py-2.5 bg-white text-slate-900 rounded-xl text-xs font-bold hover:bg-slate-200 transition">
                                <Chrome size={16} /> Google
                            </button>
                            <button onClick={() => setShow404(true)} className="flex items-center justify-center gap-2 py-2.5 bg-[#1a1a1a] text-white border border-white/10 rounded-xl text-xs font-bold hover:bg-slate-900 transition">
                                <Globe size={16} /> SSO
                            </button>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Login;
