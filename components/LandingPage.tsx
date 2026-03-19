import React from 'react';
import { 
  Hotel, 
  MessageSquare, 
  BarChart2, 
  ClipboardList, 
  Users, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle, 
  Globe 
} from 'lucide-react';

interface LandingPageProps {
  onLoginClick: () => void;
  onViewDocs: () => void;
  branding?: {
    appName: string;
    logoUrl?: string;
  };
}

const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, onViewDocs, branding }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                {branding?.logoUrl ? (
                  <img src={branding.logoUrl} alt="Logo" className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <Hotel className="text-white" size={24} />
                )}
              </div>
              <span className="font-bold text-xl text-white tracking-tight">{branding?.appName || 'GuaqAI Hospitality'}</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="https://guaqai.me" className="text-sm font-medium text-slate-400 hover:text-white transition hidden md:block">
                Platform
              </a>
              <a href="https://guaqai.me" className="text-sm font-medium text-slate-400 hover:text-white transition hidden md:block">
                Solutions
              </a>
              <button 
                onClick={onLoginClick}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-white/10 transition-all hover:border-white/20"
              >
                Log In
              </button>
              <a 
                href="https://guaqai.me"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-lg shadow-blue-600/20 transition-all hover:scale-105 active:scale-95"
              >
                Create Account
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl z-0 pointer-events-none">
          <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Live Demo Environment
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            The Operating System for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Modern Hospitality</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-xl text-slate-400 mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
            Automate 60% of guest inquiries, streamline housekeeping, and predict revenue with our Hybrid AI Concierge.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            <button 
              onClick={onLoginClick}
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold shadow-xl shadow-blue-600/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Enter Demo Environment <ArrowRight size={20} />
            </button>
            <button 
              onClick={onViewDocs}
              className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl font-semibold border border-white/10 transition-all flex items-center justify-center gap-2"
            >
              View Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-slate-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Everything you need to run a hotel</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Replace fragmented tools with a single, intelligent dashboard.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={MessageSquare}
              title="AI Concierge"
              description="Automated WhatsApp responses for bookings, room service, and FAQs."
              color="text-blue-400"
              bg="bg-blue-500/10"
            />
            <FeatureCard 
              icon={ClipboardList}
              title="Smart Ticketing"
              description="Auto-dispatch maintenance and housekeeping tasks based on guest requests."
              color="text-emerald-400"
              bg="bg-emerald-500/10"
            />
            <FeatureCard 
              icon={BarChart2}
              title="Revenue Intelligence"
              description="Real-time competitor rate scraping and dynamic pricing recommendations."
              color="text-purple-400"
              bg="bg-purple-500/10"
            />
            <FeatureCard 
              icon={Users}
              title="Staff Roster"
              description="Manage shifts, track performance, and automate handovers."
              color="text-orange-400"
              bg="bg-orange-500/10"
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Review Management"
              description="AI-drafted responses for Google and TripAdvisor reviews."
              color="text-rose-400"
              bg="bg-rose-500/10"
            />
            <FeatureCard 
              icon={Globe}
              title="Multi-Property"
              description="Centralized command center for hotel chains and groups."
              color="text-cyan-400"
              bg="bg-cyan-500/10"
            />
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="py-24 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <StatCard number="60%" label="Inquiries Automated" />
            <StatCard number="2.5x" label="Faster Response Time" />
            <StatCard number="15%" label="Revenue Uplift" />
            <StatCard number="0" label="Manual Data Entry" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to upgrade your hotel?</h2>
          <p className="text-xl text-slate-400 mb-10">
            Join forward-thinking hoteliers using Guaq AI to deliver exceptional guest experiences.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://guaqai.me"
              className="px-8 py-4 bg-white text-slate-950 hover:bg-slate-200 rounded-xl font-bold shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              Get Started for Free
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Guaq AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description, color, bg }: any) => (
  <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all hover:-translate-y-1 group">
    <div className={`w-12 h-12 ${bg} ${color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{description}</p>
  </div>
);

const StatCard = ({ number, label }: any) => (
  <div className="p-6">
    <div className="text-4xl font-bold text-white mb-2">{number}</div>
    <div className="text-slate-500 uppercase tracking-wider text-sm font-medium">{label}</div>
  </div>
);

export default LandingPage;
