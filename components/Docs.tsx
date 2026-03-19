import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MessageSquare, 
  ClipboardList, 
  BarChart2, 
  Settings, 
  ChevronRight, 
  LayoutDashboard,
  Smartphone,
  Star,
  Users
} from 'lucide-react';

interface DocsProps {
  onBack: () => void;
}

const Docs: React.FC<DocsProps> = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState('overview');

  const SECTIONS = [
    { id: 'overview', label: 'Platform Overview', icon: LayoutDashboard },
    { id: 'concierge', label: 'AI Concierge', icon: MessageSquare },
    { id: 'ticketing', label: 'Smart Ticketing', icon: ClipboardList },
    { id: 'revenue', label: 'Revenue Intelligence', icon: BarChart2 },
    { id: 'reviews', label: 'Review Management', icon: Star },
    { id: 'simulator', label: 'Bot Simulator', icon: Smartphone },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="shrink-0 h-16 bg-slate-900/50 backdrop-blur border-b border-white/5 flex items-center px-6 gap-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-white">Documentation & User Guide</h1>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900/30 border-r border-white/5 overflow-y-auto hidden md:block">
          <div className="p-4 space-y-1">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                  activeSection === section.id 
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <section.icon size={18} />
                {section.label}
                {activeSection === section.id && <ChevronRight size={14} className="ml-auto" />}
              </button>
            ))}
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="max-w-4xl mx-auto space-y-12 pb-24">
            
            {activeSection === 'overview' && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-3xl font-bold text-white mb-6">Welcome to GuaqAI Hospitality</h2>
                <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                  The central nervous system for your hotel operations. This platform unifies guest communication, 
                  service dispatch, and revenue management into a single, intelligent interface.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                    <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                      <Smartphone className="text-blue-400" size={20} /> For Front Desk
                    </h3>
                    <p className="text-sm text-slate-400">
                      Manage guest inquiries via the <strong>Live Inbox</strong>. 
                      Use the <strong>Bot Simulator</strong> to test AI responses before they go live.
                    </p>
                  </div>
                  <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                    <h3 className="font-bold text-white mb-2 flex items-center gap-2">
                      <Settings className="text-emerald-400" size={20} /> For Managers
                    </h3>
                    <p className="text-sm text-slate-400">
                      Monitor <strong>Analytics</strong> for revenue trends. 
                      Configure <strong>Auto-Replies</strong> and manage <strong>Staff Rosters</strong>.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'concierge' && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-3xl font-bold text-white mb-6">AI Concierge</h2>
                <div className="bg-slate-900 rounded-xl border border-white/10 overflow-hidden mb-8">
                  <div className="p-4 bg-slate-800/50 border-b border-white/5 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400">Preview: Chat Interface</span>
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold">G</div>
                      <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none text-sm max-w-[80%]">
                        <p>Can I get a late checkout?</p>
                      </div>
                    </div>
                    <div className="flex gap-3 flex-row-reverse">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">AI</div>
                      <div className="bg-blue-600/20 border border-blue-600/30 p-3 rounded-2xl rounded-tr-none text-sm max-w-[80%]">
                        <p>I can arrange a late checkout until 2 PM for you, Mr. Smith. Would you like me to confirm this?</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="prose prose-invert max-w-none">
                  <h3>Key Features</h3>
                  <ul>
                    <li><strong>Automated Responses:</strong> The AI handles 60% of common queries instantly.</li>
                    <li><strong>Human Handoff:</strong> Complex issues are flagged for staff review.</li>
                    <li><strong>Multi-Channel:</strong> Works seamlessly across WhatsApp and Web Chat.</li>
                  </ul>
                </div>
              </section>
            )}

            {activeSection === 'ticketing' && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-3xl font-bold text-white mb-6">Smart Ticketing</h2>
                <div className="bg-slate-900 rounded-xl border border-white/10 overflow-hidden mb-8">
                   <div className="p-4 bg-slate-800/50 border-b border-white/5 flex items-center gap-2">
                      <div className="px-2 py-1 rounded bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold">CRITICAL</div>
                      <span className="text-sm font-medium text-white">AC Leakage in Room 304</span>
                   </div>
                   <div className="p-6 grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="block text-slate-500 text-xs mb-1">Assigned To</span>
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-orange-600 flex items-center justify-center text-[10px]">JD</div>
                           <span>John Doe (Maintenance)</span>
                        </div>
                      </div>
                      <div>
                        <span className="block text-slate-500 text-xs mb-1">Status</span>
                        <span className="text-white">In Progress</span>
                      </div>
                   </div>
                </div>
                <p className="text-slate-400">
                  Tickets are automatically created from guest chats. If a guest says "The AC is leaking", 
                  the AI categorizes it as <strong>Maintenance</strong>, assigns it to the on-duty engineer, 
                  and sets the priority based on keywords.
                </p>
              </section>
            )}

            {/* Add more sections as needed */}
            
          </div>
        </main>
      </div>
    </div>
  );
};

export default Docs;
