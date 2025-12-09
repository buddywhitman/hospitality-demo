
import React, { useState } from 'react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, AreaChart, Area, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend
} from 'recharts';
import { TrendingUp, Users, DollarSign, Calendar, MapPin, Activity, Building2, Target, Layers, ChevronDown, ChevronRight } from 'lucide-react';
import { CompetitorData, View } from '../types';

interface AnalyticsProps {
    onNavigateToView?: (view: View) => void;
}

// ... Existing Data Constants (Retention, Spending, Sentiment, Competitor) ...
const retentionData = [
    { stage: '1st Visit', count: 1200 },
    { stage: '2nd Visit', count: 450 },
    { stage: '3rd+ Visit', count: 180 },
    { stage: 'Loyal (5+)', count: 65 },
];

const spendingData = [
    { name: 'Room Revenue', value: 65, color: '#3b82f6' },
    { name: 'F&B Dining', value: 20, color: '#10b981' },
    { name: 'Spa & Wellness', value: 10, color: '#8b5cf6' },
    { name: 'Other Services', value: 5, color: '#f59e0b' },
];

const competitorRadarData = [
  { subject: 'Price Value', A: 120, B: 110, C: 130, fullMark: 150 },
  { subject: 'Cleanliness', A: 98, B: 130, C: 120, fullMark: 150 },
  { subject: 'Service', A: 86, B: 130, C: 110, fullMark: 150 },
  { subject: 'Location', A: 99, B: 100, C: 100, fullMark: 150 },
  { subject: 'Amenities', A: 85, B: 90, C: 110, fullMark: 150 },
  { subject: 'Food', A: 65, B: 85, C: 100, fullMark: 150 },
];

const competitorStats = [
    { name: 'Country Inn (Us)', adr: 8000, rating: 4.8, occupancy: 92, color: '#8b5cf6' },
    { name: 'Fortune Valley View', adr: 8500, rating: 4.7, occupancy: 88, color: '#10b981' },
    { name: 'Tea Tree Suites', adr: 6500, rating: 4.5, occupancy: 75, color: '#f59e0b' },
    { name: 'Hometown Galleria', adr: 5500, rating: 4.2, occupancy: 60, color: '#64748b' },
];

const Analytics: React.FC<AnalyticsProps> = ({ onNavigateToView }) => {
    const [activeTab, setActiveTab] = useState<'general' | 'competition' | 'floorplan'>('general');

    const renderTabs = () => (
        <div className="flex gap-1 bg-slate-900/50 p-1 rounded-xl border border-white/5 mb-6 w-fit">
            <button onClick={() => setActiveTab('general')} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'general' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}>
                <Activity size={16}/> Guest Insights
            </button>
            <button onClick={() => setActiveTab('competition')} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'competition' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}>
                <Target size={16}/> Competitor Intel
            </button>
            <button onClick={() => setActiveTab('floorplan')} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === 'floorplan' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}>
                <Layers size={16}/> Sentiment Floor Plan
            </button>
        </div>
    );

    return (
        <div className="p-8 h-full overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent pb-24 min-w-0">
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Analytics & Intelligence</h1>
                    <p className="text-slate-400 mb-8">Data-driven insights for strategic decision making.</p>
                </div>
            </div>

            {renderTabs()}

            {/* --- GENERAL TAB --- */}
            {activeTab === 'general' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Top KPIs */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        {[
                            { label: 'Repeat Guest Rate', value: '28%', sub: '+4.2% vs last month', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
                            { label: 'Avg. Guest Spend', value: '₹4,200', sub: 'Per stay', icon: DollarSign, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
                            { label: 'Avg. Stay Duration', value: '3.2 Days', sub: 'Leisure segment up', icon: Calendar, color: 'text-purple-400', bg: 'bg-purple-400/10' },
                            { label: 'Net Promoter Score', value: '72', sub: 'Excellent', icon: Activity, color: 'text-amber-400', bg: 'bg-amber-400/10' },
                        ].map((stat, idx) => (
                            <div key={idx} className="glass-panel p-5 rounded-2xl flex items-center justify-between border border-white/5">
                                <div>
                                    <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                                    <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                                    <p className="text-xs text-slate-500 mt-1">{stat.sub}</p>
                                </div>
                                <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                                    <stat.icon size={24} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        <div className="glass-panel p-6 rounded-2xl border border-white/5">
                            <h3 className="text-lg font-semibold text-white mb-6">Guest Retention Funnel</h3>
                            <div className="h-[300px] min-w-0 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={retentionData}>
                                        <defs>
                                            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                        <XAxis dataKey="stage" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                                        <Area type="monotone" dataKey="count" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCount)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="glass-panel p-6 rounded-2xl border border-white/5">
                            <h3 className="text-lg font-semibold text-white mb-6">Revenue Attribution</h3>
                            <div className="flex flex-col md:flex-row items-center justify-center h-[300px] min-w-0 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={spendingData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                            {spendingData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="space-y-3 w-full md:w-auto p-4">
                                    {spendingData.map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                            <span className="flex-1">{item.name}</span>
                                            <span className="font-bold">{item.value}%</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

             {/* --- COMPETITION TAB --- */}
             {activeTab === 'competition' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Radar Chart */}
                        <div className="glass-panel p-6 rounded-2xl border border-white/5">
                            <h3 className="text-lg font-semibold text-white mb-2">Market Position (Attribute Analysis)</h3>
                            <p className="text-xs text-slate-400 mb-6">Real-time data scraped from Agoda, TripAdvisor & Booking.com</p>
                            <div className="h-[350px] min-w-0 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={competitorRadarData}>
                                        <PolarGrid stroke="#334155" />
                                        <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={12} tickLine={false} />
                                        <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="#475569" />
                                        <Radar name="Tea Tree" dataKey="A" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} />
                                        <Radar name="Fortune Valley" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
                                        <Radar name="Country Inn" dataKey="C" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} />
                                        <Legend />
                                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none' }} itemStyle={{ fontSize: 12 }} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Comparision Table */}
                        <div className="space-y-6">
                            <div className="glass-panel p-6 rounded-2xl border border-white/5">
                                <h3 className="text-lg font-semibold text-white mb-6">Direct Competitor Set</h3>
                                <div className="space-y-4">
                                    {competitorStats.map((comp, idx) => (
                                        <div key={idx} className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-10 rounded-full" style={{backgroundColor: comp.color}}></div>
                                                <div>
                                                    <h4 className="text-white font-medium">{comp.name}</h4>
                                                    <p className="text-xs text-slate-400">Occ: {comp.occupancy}%</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-white font-bold">₹{comp.adr}</p>
                                                <div className="flex items-center gap-1 justify-end">
                                                    <span className="text-xs text-slate-400">{comp.rating}</span>
                                                    <div className="flex">
                                                        {[...Array(5)].map((_, i) => (
                                                            <div key={i} className={`w-1.5 h-1.5 rounded-full mx-[1px] ${i < Math.floor(comp.rating) ? 'bg-amber-400' : 'bg-slate-700'}`}></div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- FLOOR PLAN TAB --- */}
            {activeTab === 'floorplan' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="glass-panel p-4 md:p-8 rounded-2xl border border-white/5 mx-auto max-w-6xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-50">
                             <Building2 size={120} className="text-white/5"/>
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-8 text-center">Real-time Sentiment Heatmap</h3>
                        
                        <div className="space-y-2 relative z-10">
                            {/* Rooftop */}
                            <FloorRow label="ROOFTOP (6th)">
                                <div className="col-span-10 grid grid-cols-3 gap-3 h-20">
                                    <AreaBlock name="Swimming Pool" score={95} onClick={() => onNavigateToView?.(View.TICKETS)}/>
                                    <AreaBlock name="Sky Gym" score={88} onClick={() => onNavigateToView?.(View.TICKETS)}/>
                                    <AreaBlock name="Rooftop Restobar" score={72} issues={3} onClick={() => onNavigateToView?.(View.TICKETS)}/>
                                </div>
                            </FloorRow>

                            {/* 5th Floor - Suites Logic */}
                            <FloorRow label="5th Floor">
                                <div className="col-span-10 grid grid-cols-12 gap-2 h-16">
                                    <RoomBlock room="501 (S)" score={92} span={2} tooltip="Presidential Suite"/>
                                    <RoomBlock room="502 (S)" score={95} span={2} tooltip="Junior Suite"/>
                                    {[503, 504, 505, 506, 507, 508, 509, 510].map(room => <RoomBlock key={room} room={room.toString()} score={room === 505 ? 45 : 90} span={1} />)}
                                </div>
                            </FloorRow>

                             {/* 4th Floor - REFACTORED to flex wrap */}
                             <FloorRow label="4th Floor">
                                <div className="col-span-10 flex flex-wrap gap-1 min-h-[48px]">
                                    {[...Array(13)].map((_, i) => <RoomBlock key={i} room={`4${(i+1).toString().padStart(2, '0')}`} score={85 + (i%5)} isFlex />)}
                                </div>
                            </FloorRow>

                            {/* 3rd Floor - REFACTORED to flex wrap */}
                            <FloorRow label="3th Floor">
                                <div className="col-span-10 flex flex-wrap gap-1 min-h-[48px]">
                                    {[...Array(13)].map((_, i) => {
                                        const roomNum = 300 + i + 1;
                                        return <RoomBlock key={i} room={roomNum.toString()} score={roomNum === 304 ? 30 : 92} isFlex />
                                    })}
                                </div>
                            </FloorRow>

                            {/* 2nd Floor (Banquet) */}
                             <FloorRow label="2nd Floor">
                                <div className="col-span-10 grid grid-cols-2 gap-3 h-20">
                                    <AreaBlock name="Grand Banquet Hall" score={98} onClick={() => onNavigateToView?.(View.TICKETS)}/>
                                    <AreaBlock name="Board Room" score={85} onClick={() => onNavigateToView?.(View.TICKETS)}/>
                                </div>
                            </FloorRow>

                             {/* 1st Floor - REFACTORED to flex wrap */}
                             <FloorRow label="1st Floor">
                                <div className="col-span-10 flex flex-wrap gap-1 min-h-[48px]">
                                    {[...Array(13)].map((_, i) => {
                                        const roomNum = 100 + i + 1;
                                        return <RoomBlock key={i} room={roomNum.toString()} score={roomNum === 102 ? 60 : 88} isFlex />
                                    })}
                                </div>
                            </FloorRow>

                            {/* Ground Floor */}
                            <FloorRow label="Ground">
                                <div className="col-span-10 grid grid-cols-3 gap-3 h-20">
                                    <AreaBlock name="Front Desk / Lobby" score={92} onClick={() => onNavigateToView?.(View.TICKETS)}/>
                                    <AreaBlock name="Mosaic (Indoor Dining)" score={89} onClick={() => onNavigateToView?.(View.TICKETS)}/>
                                    <AreaBlock name="Spice (Outdoor)" score={78} issues={1} onClick={() => onNavigateToView?.(View.TICKETS)}/>
                                </div>
                            </FloorRow>
                        </div>

                        <div className="flex justify-center gap-6 mt-8 text-xs text-slate-400">
                             <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded"></div> Positive (80-100)</div>
                             <div className="flex items-center gap-2"><div className="w-3 h-3 bg-amber-500 rounded"></div> Neutral (50-79)</div>
                             <div className="flex items-center gap-2"><div className="w-3 h-3 bg-rose-500 rounded"></div> Critical (&lt;50)</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Collapsible Floor Row Component
const FloorRow: React.FC<{ label: string, children: React.ReactNode }> = ({ label, children }) => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className={`grid grid-cols-12 gap-3 transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-60'}`}>
            <div 
                onClick={() => setIsOpen(!isOpen)}
                className="col-span-2 flex flex-col items-center justify-center text-[10px] md:text-xs text-slate-400 font-mono border-r border-white/5 cursor-pointer hover:text-white hover:bg-white/5 transition rounded-l-lg py-2"
            >
                {label}
                {isOpen ? <ChevronDown size={14} className="mt-1"/> : <ChevronRight size={14} className="mt-1"/>}
            </div>
            <div className={`col-span-10 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                {children}
            </div>
        </div>
    );
};

// Helper Components for Floor Plan
const RoomBlock: React.FC<{ room: string; score: number; span?: number; tooltip?: string, isFlex?: boolean }> = ({ room, score, span = 1, tooltip, isFlex = false }) => {
    let color = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200';
    if(score < 50) color = 'bg-rose-500/20 border-rose-500/40 text-rose-200 animate-pulse';
    else if(score < 80) color = 'bg-amber-500/20 border-amber-500/40 text-amber-200';

    const style = isFlex ? { minWidth: '55px', flex: '1 0 auto' } : { gridColumn: `span ${span}` };

    return (
        <div 
            className={`rounded-lg border flex items-center justify-center text-[10px] md:text-xs font-medium cursor-pointer hover:bg-opacity-50 transition ${color} relative group h-full py-2`}
            style={style}
            title={tooltip}
        >
            {room}
            <div className="absolute opacity-0 group-hover:opacity-100 bottom-full mb-1 bg-black text-white text-[10px] p-1 rounded whitespace-nowrap z-20 pointer-events-none">
                Score: {score}/100 {tooltip ? `• ${tooltip}` : ''}
            </div>
        </div>
    );
};

const AreaBlock: React.FC<{ name: string; score: number; issues?: number; onClick?: () => void }> = ({ name, score, issues, onClick }) => {
    let color = 'bg-emerald-500/20 border-emerald-500/40';
    let textColor = 'text-emerald-200';
    if(score < 50) { color = 'bg-rose-500/20 border-rose-500/40'; textColor = 'text-rose-200'; }
    else if(score < 80) { color = 'bg-amber-500/20 border-amber-500/40'; textColor = 'text-amber-200'; }

    return (
        <div 
            onClick={onClick}
            className={`rounded-xl border p-2 md:p-3 flex flex-col justify-center relative hover:scale-[1.02] transition duration-200 cursor-pointer ${color} h-full`}
        >
            <span className={`text-[10px] md:text-xs font-bold ${textColor} truncate`}>{name}</span>
            <div className="flex justify-between items-center mt-1">
                <span className="text-[9px] text-slate-400">Score: {score}</span>
                {issues && <span className="text-[9px] bg-rose-500 text-white px-1.5 rounded-full hover:bg-rose-600 shadow-sm">{issues} Issues</span>}
            </div>
        </div>
    );
};

export default Analytics;
