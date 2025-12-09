
import React, { useState, useEffect, useRef } from 'react';
import { Send, RefreshCw, Smartphone, Star, MessageCircle, ThumbsUp, ThumbsDown, Wifi } from 'lucide-react';
import { Message, ChatSender, SimulationStage, Alert, ReviewConfig } from '../types';
import { generateBotResponse } from '../services/geminiService';

interface LiveSimulatorProps {
  onTicketCreate: (ticket: any) => void;
  onCreateAlert: (alert: Alert) => void;
  reviewConfig: ReviewConfig;
}

const LiveSimulator: React.FC<LiveSimulatorProps> = ({ onTicketCreate, onCreateAlert, reviewConfig }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: ChatSender.BOT,
      text: 'Welcome to Country Inn & Suites, Manipal! 🏨 I am Guaq, your personal assistant. Type "Hi" to get started.',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [stage, setStage] = useState<SimulationStage>(SimulationStage.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isTyping]);

  const handleSendMessage = async (textOverride?: string) => {
    const text = textOverride || inputText;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: ChatSender.USER,
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Determine stage transition logic
    let currentStage = stage;
    const lowerInput = text.toLowerCase();
    
    // --- POST STAY LOGIC ---
    if (stage === SimulationStage.POST_STAY) {
        const rating = parseInt(lowerInput.match(/\d/)?.[0] || '0');
        
        if (rating > 0 && rating <= 5) {
            await new Promise(r => setTimeout(r, 1000));
            setIsTyping(false);

            if (rating >= 4) {
                 const baseUrl = reviewConfig.platform === 'google' 
                    ? 'https://search.google.com/local/writereview?placeid=ChIJ...' 
                    : 'https://www.tripadvisor.in/UserReviewEdit-g...';
                 const encodedText = encodeURIComponent(reviewConfig.prefilledText);
                 const deepLink = `${baseUrl}&rating=${reviewConfig.minRating}&text=${encodedText}`;

                 const botMsg: Message = {
                     id: Date.now().toString(),
                     sender: ChatSender.BOT,
                     text: `We are delighted you enjoyed your stay! 🌟\n\nIt would mean the world to us if you could share this on ${reviewConfig.platform === 'google' ? 'Google' : 'TripAdvisor'}. It only takes 10 seconds! 👇\n\n${deepLink}`,
                     timestamp: new Date()
                 };
                 setMessages(prev => [...prev, botMsg]);
                 setStage(SimulationStage.IDLE);
                 return;
            } else {
                 currentStage = SimulationStage.SERVICE_RECOVERY;
                 setStage(currentStage);

                 const alertId = Date.now();
                 onCreateAlert({
                     id: alertId,
                     userId: 999,
                     type: 'critical',
                     msg: `Room 505 (Sim): Negative Post-Stay Rating (${rating}/5). Manual recovery needed.`,
                     time: 'Just now'
                 });

                 const ticketId = `T-${Date.now().toString().slice(-4)}`;
                 onTicketCreate({
                    id: ticketId,
                    roomId: '505 (Sim)',
                    guestName: 'Simulated Guest',
                    category: 'Front Desk', 
                    description: `Guest rated ${rating}/5 in post-stay feedback. Reason: User input pending.`,
                    status: 'New',
                    priority: 'Critical',
                    createdAt: new Date()
                 });
            }
        }
    }

    // --- PULSE CHECK LOGIC ---
    if (stage === SimulationStage.PULSE_CHECK) {
      const rating = parseInt(lowerInput.match(/\d/)?.[0] || '0');
      if (rating > 0 && rating < 4) {
        currentStage = SimulationStage.SERVICE_RECOVERY;
        setStage(currentStage);
        
        const ticketId = `T-${Date.now().toString().slice(-4)}`;
        onTicketCreate({
          id: ticketId,
          roomId: '505 (Sim)',
          guestName: 'Simulated Guest',
          category: 'Housekeeping',
          description: `Guest rated ${rating}/5 during Pulse Check. Negative sentiment detected.`,
          status: 'New',
          priority: 'High',
          createdAt: new Date()
        });

        onCreateAlert({
            id: Date.now(),
            userId: 999,
            type: 'critical',
            msg: `Room 505 (Sim): Pulse Check Alert (${rating}/5). Ticket #${ticketId} created.`,
            time: 'Just now'
        });

      } else if (rating >= 4) {
        currentStage = SimulationStage.IDLE;
        setStage(currentStage);
      }
    }

    // Call Gemini
    const history = messages.map(m => `${m.sender}: ${m.text}`);
    const botText = await generateBotResponse(history, userMsg.text, currentStage);

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      sender: ChatSender.BOT,
      text: botText,
      timestamp: new Date()
    };

    setIsTyping(false);
    setMessages(prev => [...prev, botMsg]);
  };

  const triggerPulseCheck = () => {
    setStage(SimulationStage.PULSE_CHECK);
    const msg: Message = {
      id: Date.now().toString(),
      sender: ChatSender.SYSTEM,
      text: '--- Pulse Check Triggered ---',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, msg]);
    
    setIsTyping(true);
    setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            sender: ChatSender.BOT,
            text: "Hello! We hope you're settling in well. On a scale of 1-5, how would you rate your stay so far? 🌟",
            timestamp: new Date()
        }]);
    }, 1000);
  };

  const triggerPostStayReview = () => {
    setStage(SimulationStage.POST_STAY);
    const msg: Message = {
        id: Date.now().toString(),
        sender: ChatSender.SYSTEM,
        text: '--- Post-Stay Workflow Triggered ---',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, msg]);

      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, {
            id: Date.now().toString(),
            sender: ChatSender.BOT,
            text: "Thank you for choosing Country Inn! We hope you had a pleasant journey home. 🚗\n\nCould you rate your overall experience with us from 1 to 5?",
            timestamp: new Date()
        }]);
    }, 1000);
  };

  const triggerBooking = () => {
     setStage(SimulationStage.BOOKING);
     handleSendMessage('I want to book a room for my next visit.');
  }

  const resetChat = () => {
    setMessages([{
      id: Date.now().toString(),
      sender: ChatSender.BOT,
      text: 'Welcome to Country Inn & Suites, Manipal! 🏨 I am Guaq, your personal assistant. Type "Hi" to get started.',
      timestamp: new Date()
    }]);
    setStage(SimulationStage.IDLE);
    setInputText('');
  }

  return (
    <div className="flex flex-col lg:flex-row h-full w-full overflow-hidden bg-slate-950">
      
      {/* PHONE SIMULATOR AREA */}
      <div className="flex-1 flex items-center justify-center relative p-4 lg:p-8 min-h-0">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 to-slate-950 pointer-events-none"></div>

          {/* Phone Frame - Fixed Layout Structure */}
          <div className="relative z-10 w-full max-w-[360px] h-full max-h-[720px] flex flex-col shadow-2xl rounded-[3rem] border-8 border-slate-900 bg-slate-950 overflow-hidden ring-1 ring-white/10">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20"></div>

              {/* Status Bar */}
              <div className="bg-slate-900 text-white px-6 pt-3 pb-2 flex justify-between items-center text-[10px] z-10 select-none shrink-0">
                  <span>9:41</span>
                  <div className="flex gap-1.5">
                      <Wifi size={12}/>
                      <div className="w-4 h-2 bg-white rounded-[2px]"></div>
                  </div>
              </div>

              {/* App Header */}
              <div className="bg-slate-800/90 backdrop-blur-md p-3 flex items-center gap-3 border-b border-white/5 z-10 shrink-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">G</div>
                <div>
                    <h3 className="text-white font-semibold text-sm">Guaq Assistant</h3>
                    <p className="text-blue-400 text-[10px] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Online
                    </p>
                </div>
              </div>

              {/* Chat Area - Scrollable */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950 scrollbar-hide">
                 {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === ChatSender.USER ? 'justify-end' : 'justify-start'} ${msg.sender === ChatSender.SYSTEM ? 'justify-center' : ''}`}>
                        {msg.sender === ChatSender.SYSTEM ? (
                            <span className="text-[10px] text-slate-500 bg-slate-900/80 px-2 py-1 rounded-lg border border-slate-800">{msg.text}</span>
                        ) : (
                            <div className={`max-w-[85%] p-3 text-sm rounded-2xl shadow-sm break-words ${
                                msg.sender === ChatSender.USER ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
                            }`}>
                                {msg.text}
                            </div>
                        )}
                    </div>
                 ))}
                 {isTyping && (
                     <div className="flex justify-start">
                        <div className="bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-none border border-slate-700">
                             <div className="flex gap-1">
                                 <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></span>
                                 <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-100"></span>
                                 <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-200"></span>
                             </div>
                        </div>
                     </div>
                 )}
                 <div ref={messagesEndRef}/>
              </div>

              {/* Input Area */}
              <div className="p-3 bg-slate-900 border-t border-white/5 shrink-0">
                  <div className="flex items-center gap-2 bg-slate-800 rounded-full px-4 py-2 border border-slate-700">
                      <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type..."
                        className="bg-transparent flex-1 text-white text-sm outline-none placeholder-slate-500"
                      />
                      <button onClick={() => handleSendMessage()} className="text-blue-500">
                          <Send size={18} />
                      </button>
                  </div>
              </div>
          </div>
      </div>

      {/* CONTROLS PANEL */}
      <div className="w-full lg:w-96 bg-slate-900 border-t lg:border-t-0 lg:border-l border-white/5 flex flex-col shrink-0 z-20 shadow-xl overflow-hidden h-[40%] lg:h-full">
          <div className="p-5 border-b border-white/5 flex justify-between items-center bg-slate-900">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Smartphone className="text-blue-400" size={20}/> Simulator
              </h2>
              <button onClick={resetChat} className="text-xs flex items-center gap-1 text-slate-400 hover:text-white bg-white/5 px-2 py-1 rounded transition">
                  <RefreshCw size={12}/> Reset
              </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Triggers */}
              <div>
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Workflow Scenarios</h3>
                  <div className="grid grid-cols-1 gap-2">
                       <button onClick={triggerPulseCheck} className="flex items-center gap-3 px-3 py-3 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 text-sm font-medium border border-blue-500/20 transition text-left group">
                          <div className="p-1.5 bg-blue-500/20 rounded-md group-hover:bg-blue-500/30 transition"><RefreshCw size={16}/></div>
                          <div>
                              <span className="block text-white">Pulse Check</span>
                              <span className="text-xs opacity-70">Simulate mid-stay check-in</span>
                          </div>
                       </button>

                       <button onClick={triggerPostStayReview} className="flex items-center gap-3 px-3 py-3 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 text-sm font-medium border border-purple-500/20 transition text-left group">
                          <div className="p-1.5 bg-purple-500/20 rounded-md group-hover:bg-purple-500/30 transition"><Star size={16}/></div>
                          <div>
                              <span className="block text-white">Post-Stay Feedback</span>
                              <span className="text-xs opacity-70">Trigger review workflow</span>
                          </div>
                       </button>

                       <button onClick={triggerBooking} className="flex items-center gap-3 px-3 py-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-sm font-medium border border-emerald-500/20 transition text-left group">
                          <div className="p-1.5 bg-emerald-500/20 rounded-md group-hover:bg-emerald-500/30 transition"><MessageCircle size={16}/></div>
                          <div>
                              <span className="block text-white">New Booking</span>
                              <span className="text-xs opacity-70">Direct booking inquiry</span>
                          </div>
                       </button>
                  </div>
              </div>

              {/* User Responses */}
              <div>
                   <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Quick User Responses</h3>
                   <div className="space-y-2">
                      <button onClick={() => handleSendMessage('5')} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm transition">
                          <ThumbsUp size={14} className="text-emerald-400"/> Guest Rates 5/5 (Happy)
                      </button>
                      <button onClick={() => handleSendMessage('2')} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm transition">
                          <ThumbsDown size={14} className="text-rose-400"/> Guest Rates 2/5 ( unhappy)
                      </button>
                   </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700 text-xs text-slate-400">
                  Current Stage: <span className="font-mono text-white bg-slate-700 px-1 rounded">{stage}</span>
              </div>
          </div>
      </div>
    </div>
  );
};

export default LiveSimulator;
