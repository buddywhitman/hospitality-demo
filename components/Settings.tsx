
import React, { useState } from 'react';
import { Save, Link, Star, Copy, Check, Building2, Bell, MessageSquare, ToggleLeft, ToggleRight } from 'lucide-react';
import { ReviewConfig, UserRole } from '../types';

interface SettingsProps {
    role: UserRole;
    config: ReviewConfig;
    onUpdateConfig: (config: ReviewConfig) => void;
}

const Settings: React.FC<SettingsProps> = ({ role, config, onUpdateConfig }) => {
    const isReadOnly = role === 'staff';

    const [generatedLink, setGeneratedLink] = useState('');
    const [copied, setCopied] = useState(false);
    const [autoReply, setAutoReply] = useState(true);

    const updateLink = (newConfig: ReviewConfig) => {
        if (isReadOnly) return;
        onUpdateConfig(newConfig);
        const baseUrl = newConfig.platform === 'google' 
            ? 'https://search.google.com/local/writereview?placeid=ChIJ...' 
            : 'https://www.tripadvisor.in/UserReviewEdit-g...';
        
        const encodedText = encodeURIComponent(newConfig.prefilledText);
        setGeneratedLink(`${baseUrl}&rating=${newConfig.minRating}&text=${encodedText}`);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    
    return (
        <div className="p-8 h-full overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent pb-24">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">System Settings</h1>
                    {isReadOnly && <span className="text-xs text-amber-400 font-medium bg-amber-400/10 px-2 py-1 rounded mt-2 inline-block">Read Only View (Staff Access)</span>}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Deep Link Config */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
                    <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                        <Link size={20} className="text-blue-400"/> Automated Review Deep Links
                    </h3>
                    
                    <div className="space-y-6">
                        {/* Platform Select */}
                        <div>
                            <label className="block text-xs text-slate-400 mb-3 uppercase tracking-wider font-semibold">Review Platform</label>
                            <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-700 w-fit">
                                <button 
                                    onClick={() => updateLink({...config, platform: 'google'})}
                                    disabled={isReadOnly}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition ${config.platform === 'google' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'} ${isReadOnly ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    Google Maps
                                </button>
                                <button 
                                    onClick={() => updateLink({...config, platform: 'tripadvisor'})}
                                    disabled={isReadOnly}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition ${config.platform === 'tripadvisor' ? 'bg-emerald-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'} ${isReadOnly ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    TripAdvisor
                                </button>
                            </div>
                        </div>

                        {/* Rating Threshold */}
                        <div>
                            <label className="block text-xs text-slate-400 mb-3 uppercase tracking-wider font-semibold">Default Star Rating</label>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button 
                                        key={star}
                                        onClick={() => updateLink({...config, minRating: star})}
                                        disabled={isReadOnly}
                                        className={`p-2 rounded-lg transition ${config.minRating >= star ? 'text-amber-400 hover:bg-amber-400/10' : 'text-slate-600 hover:bg-white/5'} ${isReadOnly ? 'cursor-not-allowed' : ''}`}
                                    >
                                        <Star size={24} fill={config.minRating >= star ? "currentColor" : "none"} />
                                    </button>
                                ))}
                            </div>
                            <p className="text-xs text-slate-500 mt-2">
                                *This star rating will be pre-selected when the link opens.
                            </p>
                        </div>

                        {/* Prefilled Text */}
                        <div>
                            <label className="block text-xs text-slate-400 mb-2 uppercase tracking-wider font-semibold">Prefilled Review Text</label>
                            <textarea 
                                value={config.prefilledText}
                                onChange={(e) => updateLink({...config, prefilledText: e.target.value})}
                                disabled={isReadOnly}
                                rows={3}
                                className={`w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 focus:border-blue-500 outline-none transition text-sm resize-none ${isReadOnly ? 'opacity-50' : ''}`}
                            />
                        </div>

                        {/* Generated Link Preview */}
                        <div className="bg-slate-900/50 p-4 rounded-xl border border-dashed border-slate-700">
                             <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-slate-500 font-mono">GENERATED DEEPLINK</span>
                                <button onClick={handleCopy} className="text-slate-400 hover:text-white transition">
                                    {copied ? <Check size={14} className="text-emerald-400"/> : <Copy size={14}/>}
                                </button>
                             </div>
                             <p className="text-xs text-blue-400 font-mono break-all line-clamp-2">
                                 {generatedLink || 'Select options to generate link...'}
                             </p>
                        </div>

                        {!isReadOnly && (
                            <button className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-lg text-sm font-medium transition shadow-lg shadow-blue-900/30">
                                <Save size={16}/> Save Configuration
                            </button>
                        )}
                    </div>
                </div>

                {/* General Settings */}
                <div className="space-y-6">
                    <div className="glass-panel p-6 rounded-2xl border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Building2 size={18} className="text-purple-400"/> Hotel Profile
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-slate-400 block mb-1">Property Name</label>
                                <input disabled type="text" value="Country Inn & Suites by Radisson, Manipal" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300"/>
                            </div>
                             <div>
                                <label className="text-xs text-slate-400 block mb-1">Timezone</label>
                                <input disabled type="text" value="Asia/Kolkata (GMT+5:30)" className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300"/>
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel p-6 rounded-2xl border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <MessageSquare size={18} className="text-emerald-400"/> Automation
                        </h3>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-200 font-medium">Auto-Reply to New Guests</p>
                                <p className="text-xs text-slate-500 mt-1">Send welcome message automatically on check-in sync.</p>
                            </div>
                            <button 
                                onClick={() => !isReadOnly && setAutoReply(!autoReply)}
                                className={`text-2xl transition ${isReadOnly ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${autoReply ? 'text-emerald-500' : 'text-slate-600'}`}
                            >
                                {autoReply ? <ToggleRight size={32}/> : <ToggleLeft size={32}/>}
                            </button>
                        </div>
                    </div>

                    <div className="glass-panel p-6 rounded-2xl border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Bell size={18} className="text-rose-400"/> Notification Preferences
                        </h3>
                        <div className="space-y-3">
                             <div className="flex items-center gap-3">
                                 <div className="w-4 h-4 rounded border border-slate-600 bg-blue-600 flex items-center justify-center text-xs">✓</div>
                                 <span className="text-sm text-slate-300">Negative Feedback Alerts (Rating &lt; 4)</span>
                             </div>
                             <div className="flex items-center gap-3">
                                 <div className="w-4 h-4 rounded border border-slate-600 bg-blue-600 flex items-center justify-center text-xs">✓</div>
                                 <span className="text-sm text-slate-300">Daily Sentiment Digest</span>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Settings;
