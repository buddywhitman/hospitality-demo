
import React, { useState } from 'react';
import { LayoutDashboard, MessageSquare, Settings as SettingsIcon, Smartphone, Megaphone, User, X, Shield, BarChart2, Menu, ClipboardList, Users } from 'lucide-react';
import Dashboard from './components/Dashboard';
import LiveSimulator from './components/LiveSimulator';
import Inbox from './components/Inbox';
import Settings from './components/Settings';
import Campaigns from './components/Campaigns';
import Analytics from './components/Analytics';
import Tickets from './components/Tickets';
import Staff from './components/Staff';
import { UserRole, View, StaffMember, Ticket, Alert, ReviewConfig } from './types';

// Mock Initial Staff Data
const initialStaffList: StaffMember[] = [
    { id: 'S-01', name: 'Rajesh Kumar', role: 'Front Desk', email: 'rajesh@hotel.com', phone: '9876543210', currentShift: 'Morning', isOnDuty: true, avatarBg: 'bg-blue-600' },
    { id: 'S-02', name: 'Priya Singh', role: 'Housekeeping', email: 'priya@hotel.com', phone: '9876543211', currentShift: 'Morning', isOnDuty: true, avatarBg: 'bg-emerald-600' },
    { id: 'S-03', name: 'John Doe', role: 'Maintenance', email: 'john@hotel.com', phone: '9876543212', currentShift: 'Evening', isOnDuty: false, avatarBg: 'bg-orange-600' },
];

const initialTickets: Ticket[] = [
  { id: 'T-1024', roomId: '304', guestName: 'Mr. John Doe', category: 'Maintenance', description: 'AC unit leaking water on nightstand', status: 'New', priority: 'Critical', createdAt: new Date(Date.now() - 1000 * 60 * 15) },
  { id: 'T-1025', roomId: '505', guestName: 'Mike Ross', category: 'Housekeeping', description: 'Request for extra pillows and towels', status: 'New', priority: 'Medium', createdAt: new Date(Date.now() - 1000 * 60 * 45) },
  { id: 'T-1022', roomId: '102', guestName: 'Sarah J', category: 'F&B', description: 'Breakfast cold upon delivery', status: 'In Progress', priority: 'High', createdAt: new Date(Date.now() - 1000 * 60 * 120), assignedTo: 'Rajesh (Room Service)' },
  { id: 'T-1020', roomId: '201', guestName: 'Ms. Lee', category: 'Concierge', description: 'Cab booking for airport drop', status: 'Resolved', priority: 'Low', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), assignedTo: 'Front Desk' },
];

const initialAlerts: Alert[] = [
    { id: 101, userId: 1, type: 'critical', msg: 'Room 304: AC Leakage reported (Recurring)', time: '10m ago' },
    { id: 102, userId: 2, type: 'warning', msg: 'Room 102: Negative sentiment regarding breakfast', time: '25m ago' },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [targetChatId, setTargetChatId] = useState<number | null>(null);
  const [initialMessage, setInitialMessage] = useState<string>('');
  const [userRole, setUserRole] = useState<UserRole>('admin');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Global State
  const [staffList, setStaffList] = useState<StaffMember[]>(initialStaffList);
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
  const [reviewConfig, setReviewConfig] = useState<ReviewConfig>({
      platform: 'google',
      minRating: 5,
      prefilledText: "I had a wonderful stay at Country Inn! The staff was amazing and the room was very clean."
  });

  const handleNavigateToChat = (userId: number, message: string = '') => {
    setTargetChatId(userId);
    setInitialMessage(message);
    setCurrentView(View.INBOX);
  };

  const handleNavigateToView = (view: View) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  const handleTicketCreate = (newTicket: Ticket) => {
    setTickets(prev => [newTicket, ...prev]);
  };

  const handleCreateAlert = (alert: Alert) => {
    setAlerts(prev => [alert, ...prev]);
  };

  const renderView = () => {
    switch(currentView) {
      case View.DASHBOARD: 
        return <Dashboard 
          onNavigateToChat={handleNavigateToChat} 
          onNavigateToView={handleNavigateToView} 
          role={userRole} 
          alerts={alerts}
        />;
      case View.SIMULATOR: 
        return <LiveSimulator 
          onTicketCreate={handleTicketCreate} 
          onCreateAlert={handleCreateAlert}
          reviewConfig={reviewConfig}
        />;
      case View.INBOX: 
        return <Inbox 
          targetChatId={targetChatId} 
          initialMessage={initialMessage} 
          staffList={staffList}
        />;
      case View.CAMPAIGNS: return <Campaigns />;
      case View.SETTINGS: 
        return <Settings 
          role={userRole} 
          config={reviewConfig}
          onUpdateConfig={setReviewConfig}
        />;
      case View.ANALYTICS: return <Analytics onNavigateToView={handleNavigateToView} />;
      case View.TICKETS: return <Tickets tickets={tickets} onTicketUpdate={setTickets} staffList={staffList} />;
      case View.STAFF: return <Staff staffList={staffList} onStaffUpdate={setStaffList} />;
      default: return <Dashboard onNavigateToChat={handleNavigateToChat} onNavigateToView={handleNavigateToView} role={userRole} alerts={alerts} />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: View, icon: any, label: string }) => (
    <button
      onClick={() => handleNavigateToView(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        currentView === view 
          ? 'bg-blue-600/20 text-blue-400 border border-blue-600/20 shadow-[0_0_15px_rgba(37,99,235,0.1)]' 
          : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium text-sm">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen w-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      
      {/* Sidebar - Desktop */}
      <aside className={`
        flex-col w-64 glass-panel border-r border-white/5 z-50 transition-all duration-300
        ${isMobileMenuOpen ? 'absolute inset-y-0 left-0 flex' : 'hidden md:flex'}
      `}>
         <div className="p-6 shrink-0">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <h1 className="text-white font-bold tracking-wide">GUAQ System</h1>
          </div>
          
          <nav className="space-y-2">
            <NavItem view={View.DASHBOARD} icon={LayoutDashboard} label="Overview" />
            <NavItem view={View.INBOX} icon={MessageSquare} label="Live Inbox" />
            <NavItem view={View.SIMULATOR} icon={Smartphone} label="Bot Simulator" />
            <NavItem view={View.TICKETS} icon={ClipboardList} label="Service Tickets" />
            
            {userRole === 'admin' && (
              <>
                <NavItem view={View.STAFF} icon={Users} label="Staff Roster" />
                <NavItem view={View.CAMPAIGNS} icon={Megaphone} label="Campaigns" />
                <NavItem view={View.ANALYTICS} icon={BarChart2} label="Analytics" />
                <NavItem view={View.SETTINGS} icon={SettingsIcon} label="Settings" />
              </>
            )}
            
            {userRole === 'staff' && (
               <div className="mt-8 px-4 py-2 bg-slate-800/50 rounded-lg text-xs text-slate-400 border border-slate-700/50">
                  Settings & Roster are managed by Admin.
               </div>
            )}
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-white/5 shrink-0">
            <button 
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-3 w-full p-2 -ml-2 rounded-lg hover:bg-white/5 transition text-left"
            >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border border-white/10 ${userRole === 'admin' ? 'bg-slate-700' : 'bg-emerald-700'}`}>
                   <span className="text-xs font-bold">{userRole === 'admin' ? 'RM' : 'FD'}</span>
                </div>
                <div>
                    <p className="text-sm text-white font-medium">{userRole === 'admin' ? 'Radisson Mgr.' : 'Front Desk'}</p>
                    <p className="text-xs text-slate-500 capitalize">{userRole} Access</p>
                </div>
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden relative bg-slate-950">
         {/* Mobile Header */}
         <header className="md:hidden shrink-0 h-16 bg-slate-900/90 backdrop-blur border-b border-white/5 flex items-center justify-between px-4 z-40">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="font-bold text-white">GUAQ</span>
            </div>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-300">
                {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
         </header>

         <div className="flex-1 overflow-hidden relative">
            {renderView()}
         </div>
      </main>

       {/* Auth Modal */}
      {showAuthModal && (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-slate-900 border border-white/10 p-6 rounded-2xl w-full max-w-sm shadow-2xl">
                  <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-bold text-white">Switch Role</h3>
                      <button onClick={() => setShowAuthModal(false)} className="text-slate-400 hover:text-white">
                          <X size={20}/>
                      </button>
                  </div>
                  <div className="space-y-3">
                      <button 
                          onClick={() => { setUserRole('admin'); setShowAuthModal(false); }}
                          className={`w-full p-4 rounded-xl border flex items-center gap-4 transition ${userRole === 'admin' ? 'bg-blue-600/20 border-blue-500 text-blue-100' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
                      >
                          <div className="p-2 bg-blue-500 rounded-lg text-white">
                              <Shield size={20}/>
                          </div>
                          <div className="text-left">
                              <p className="font-semibold text-sm">General Manager</p>
                              <p className="text-xs opacity-70">Full Admin Access</p>
                          </div>
                      </button>
                      <button 
                          onClick={() => { setUserRole('staff'); setShowAuthModal(false); if(currentView === View.CAMPAIGNS || currentView === View.ANALYTICS || currentView === View.STAFF || currentView === View.SETTINGS) setCurrentView(View.DASHBOARD); }}
                          className={`w-full p-4 rounded-xl border flex items-center gap-4 transition ${userRole === 'staff' ? 'bg-emerald-600/20 border-emerald-500 text-emerald-100' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'}`}
                      >
                          <div className="p-2 bg-emerald-500 rounded-lg text-white">
                              <User size={20}/>
                          </div>
                          <div className="text-left">
                              <p className="font-semibold text-sm">Front Desk Staff</p>
                              <p className="text-xs opacity-70">Limited View</p>
                          </div>
                      </button>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};

export default App;
