import React, { useState, useEffect, useRef } from 'react';
import type { MetaFunction } from "react-router";
import { Button } from "@titiptrip/ui";

export const meta: MetaFunction = () => {
  return [
    { title: "AI-Powered Jastip Escrow Chat Room | TitipTrip" },
    { name: "description", content: "Secure escrow payments, real-time AI milestone detection, and transaction health verification." },
  ];
};

type OrbState = 'idle' | 'thinking' | 'verified' | 'alert';

interface Message {
  id: string;
  sender: 'buyer' | 'seller' | 'ai';
  text: string;
  timestamp: string;
  milestoneDetected?: {
    name: string;
    description: string;
    amount?: number;
    status: 'pending' | 'secured' | 'released' | 'disputed';
  };
}

interface Milestone {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'secured' | 'released' | 'disputed';
  amount?: number;
}

export default function EscrowRoom() {
  // Orb State
  const [orbState, setOrbState] = useState<OrbState>('idle');
  const [isCopied, setIsCopied] = useState(false);
  const [selectedBank, setSelectedBank] = useState<'bca' | 'mandiri'>('bca');
  
  // Chat Messages State
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'buyer',
      text: "Hi, I would like to buy the limited edition Japanese Green Tea Matcha KitKat (5 packs) and have them shipped securely to Jakarta.",
      timestamp: "10:30 AM"
    },
    {
      id: '2',
      sender: 'seller',
      text: "Sure! I am currently in Tokyo and can get them for you. Total cost including my jastip fee would be $45.",
      timestamp: "10:32 AM"
    },
    {
      id: '3',
      sender: 'ai',
      text: "🤖 AI Advisor: I have detected a commit proposal. Would you like to lock this transaction in escrow for $45.00?",
      timestamp: "10:33 AM",
      milestoneDetected: {
        name: "Purchase 5x Matcha KitKat",
        description: "Traveler purchases & uploads receipt of the items.",
        amount: 45,
        status: 'pending'
      }
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  
  // Milestones State
  const [milestones, setMilestones] = useState<Milestone[]>([
    {
      id: 'm1',
      name: "1. Deposit Fund Secured",
      description: "Buyer deposits $45.00 into secure AI escrow.",
      status: 'pending',
      amount: 45
    },
    {
      id: 'm2',
      name: "2. Purchase Proof Uploaded",
      description: "Traveler purchases items and uploads receipt store photo.",
      status: 'pending'
    },
    {
      id: 'm3',
      name: "3. Delivery & Unboxing Evidence",
      description: "Buyer receives the parcel and verifies product condition.",
      status: 'pending'
    }
  ]);

  // Resolution slider for refunds/disputes
  const [refundSliderValue, setRefundSliderValue] = useState(50); // 50% refund

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'buyer',
      text: inputMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    
    // Trigger AI thinking state
    setOrbState('thinking');

    // Simulate AI response based on message keywords
    setTimeout(() => {
      let aiResponseText = "🤖 AI Advisor: Monitoring chat for transaction commitments. Let me know if you are ready to secure the funds.";
      let stateToSet: OrbState = 'idle';
      
      const lower = inputMessage.toLowerCase();
      if (lower.includes('pay') || lower.includes('deposit') || lower.includes('transfer')) {
        aiResponseText = "🤖 AI Advisor: I have generated the Virtual Account payment module. Please complete the transfer to lock your escrow deposit.";
        stateToSet = 'idle';
      } else if (lower.includes('bought') || lower.includes('receipt') || lower.includes('purchase')) {
        aiResponseText = "🤖 AI Advisor: Smart Scan detects receipt mention. I am updating Milestone 2 status to VERIFIED.";
        stateToSet = 'verified';
        setMilestones(prev => 
          prev.map((m, idx) => idx === 1 ? { ...m, status: 'secured' } : m)
        );
      } else if (lower.includes('received') || lower.includes('unboxed') || lower.includes('done')) {
        aiResponseText = "🤖 AI Advisor: Confirmation received. Escrow funds are ready to be fully released to the Traveler.";
        stateToSet = 'verified';
        setMilestones(prev => 
          prev.map((m, idx) => idx === 2 ? { ...m, status: 'secured' } : m)
        );
      } else if (lower.includes('dispute') || lower.includes('broken') || lower.includes('fake')) {
        aiResponseText = "⚠️ AI Advisor Alert: Dispute risk detected! Initiating resolution flow. Review fair zone refund option in the sidebar.";
        stateToSet = 'alert';
        setMilestones(prev => 
          prev.map(m => m.status === 'pending' ? { ...m, status: 'disputed' } : m)
        );
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setOrbState(stateToSet);
    }, 1500);
  };

  const handleSecurePayment = () => {
    setOrbState('thinking');
    setTimeout(() => {
      setMilestones(prev => 
        prev.map((m, idx) => idx === 0 ? { ...m, status: 'secured' } : m)
      );
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'ai',
        text: "✅ AI Advisor: Escrow deposit of $45.00 has been verified and securely locked. Traveler is authorized to proceed with purchasing the items.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setOrbState('verified');
    }, 1200);
  };

  const handleReleaseFunds = () => {
    setOrbState('thinking');
    setTimeout(() => {
      setMilestones(prev => 
        prev.map(m => ({ ...m, status: 'released' }))
      );
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'ai',
        text: "🎉 AI Advisor: Escrow transaction successfully completed! $45.00 has been released to the Traveler's wallet.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setOrbState('idle');
    }, 1200);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Compute Trust Score based on completed milestones
  const completedCount = milestones.filter(m => m.status === 'secured' || m.status === 'released').length;
  const trustScore = 40 + completedCount * 20;

  return (
    <div className="flex flex-col min-h-screen bg-surface-bg font-sans text-surface-on">
      {/* Premium Navigation Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-display font-black tracking-tight text-teal-600">
              Titip<span className="text-coral-500">Trip</span>
            </span>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-100">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
              <span className="text-xs font-semibold text-teal-700 tracking-wide uppercase">
                AI Escrow Active
              </span>
            </div>
          </div>
          
          <nav className="flex items-center gap-6 text-sm font-medium">
            <a href="/" className="text-slate-600 hover:text-teal-600 transition-colors">Home Dashboard</a>
            <span className="text-slate-300">/</span>
            <span className="text-teal-600 font-semibold font-display">Escrow Room #1042</span>
          </nav>
        </div>
      </header>

      {/* Main Split-View Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
        
        {/* Left Side: Escrow Chat Room (8 cols) */}
        <main className="lg:col-span-8 flex flex-col bg-white border border-slate-200 rounded-sixteen shadow-sm h-[calc(100vh-12rem)] min-h-[500px] overflow-hidden">
          
          {/* Room Header */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center font-display font-bold text-teal-700 text-sm">
                TS
              </div>
              <div>
                <h2 className="font-display font-bold text-slate-800 text-base">Tokyo Escrow Deal</h2>
                <p className="text-xs text-slate-500">Buyer: Jamalludin • Traveler: Satoshi</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-eight text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Funds Pending
              </span>
            </div>
          </div>

          {/* Messages Flow Area */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-50/30">
            {messages.map((msg) => {
              if (msg.sender === 'ai') {
                return (
                  <div key={msg.id} className="flex gap-3 max-w-xl mr-auto">
                    <div className="w-8 h-8 rounded-full bg-teal-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm font-semibold text-xs">
                      AI
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="p-4 rounded-sixteen bg-teal-50/70 border border-teal-100/50 text-slate-800 text-sm leading-relaxed shadow-sm">
                        {msg.text}
                      </div>
                      
                      {/* AI Milestone Proposal Action */}
                      {msg.milestoneDetected && (
                        <div className="mt-1 bg-white border border-slate-200/80 rounded-twelve p-4 shadow-sm space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-xs font-semibold uppercase text-teal-600 tracking-wider">Milestone Proposed</p>
                              <h4 className="font-display font-bold text-slate-800 mt-1">{msg.milestoneDetected.name}</h4>
                              <p className="text-xs text-slate-500 mt-0.5">{msg.milestoneDetected.description}</p>
                            </div>
                            <span className="text-lg font-black text-slate-900">${msg.milestoneDetected.amount?.toFixed(2)}</span>
                          </div>
                          
                          <div className="flex gap-2">
                            {milestones[0].status === 'pending' ? (
                              <button 
                                onClick={handleSecurePayment}
                                className="w-full bg-teal-500 hover:bg-teal-600 text-white text-xs font-semibold py-2 px-3 rounded-eight transition-colors shadow-sm"
                              >
                                Deposit Escrow Funds
                              </button>
                            ) : (
                              <div className="w-full bg-emerald-50 text-emerald-700 text-xs font-semibold py-2 px-3 rounded-eight text-center border border-emerald-100">
                                ✓ Deposit Secured
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              }

              const isBuyer = msg.sender === 'buyer';
              return (
                <div key={msg.id} className={`flex gap-3 max-w-md ${isBuyer ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm font-semibold text-xs text-white ${isBuyer ? 'bg-trust-500' : 'bg-slate-500'}`}>
                    {isBuyer ? 'B' : 'S'}
                  </div>
                  <div className={`p-4 rounded-sixteen text-sm leading-relaxed ${isBuyer ? 'bg-trust-500 text-white rounded-tr-none' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'} shadow-sm`}>
                    {msg.text}
                    <span className={`block text-[10px] mt-1.5 text-right ${isBuyer ? 'text-white/70' : 'text-slate-400'}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Form Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-100 bg-white flex gap-3 items-center">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type message... (e.g. 'I bought the items', 'I received them', or 'dispute')"
              className="flex-1 bg-slate-50 border border-slate-200 rounded-eight px-4 py-2.5 text-sm focus:outline-none focus:border-teal-500 transition-colors"
            />
            <button 
              type="submit"
              className="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-eight text-sm font-semibold transition-colors flex items-center gap-1.5 shadow-sm"
            >
              Send
            </button>
          </form>

        </main>

        {/* Right Side: Milestones, Payment & AI Health Sidebar (4 cols) */}
        <aside className="lg:col-span-4 flex flex-col gap-6">

          {/* Transaction Health Score */}
          <div className="bg-white border border-slate-200 rounded-sixteen p-6 shadow-sm">
            <h3 className="font-display font-bold text-slate-800 text-base mb-4">Transaction Health</h3>
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="28" className="stroke-slate-100" strokeWidth="6" fill="transparent" />
                  <circle cx="32" cy="32" r="28" className="stroke-teal-500 transition-all duration-500" strokeWidth="6" fill="transparent"
                    strokeDasharray={2 * Math.PI * 28}
                    strokeDashoffset={2 * Math.PI * 28 * (1 - trustScore / 100)} />
                </svg>
                <span className="absolute font-display font-bold text-slate-800 text-sm">{trustScore}%</span>
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 text-sm">Algorithmic Trust Level</h4>
                <p className="text-xs text-slate-500 mt-0.5">Calculated by AI based on verification events.</p>
              </div>
            </div>
          </div>

          {/* Active Milestones Tracker */}
          <div className="bg-white border border-slate-200 rounded-sixteen p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-slate-800 text-base">Milestone Escrow Summary</h3>
              <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100">
                Secure
              </span>
            </div>
            
            <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
              {milestones.map((milestone, idx) => (
                <div key={milestone.id} className="flex gap-4 relative">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 z-10 text-xs font-bold ${
                    milestone.status === 'released' 
                      ? 'bg-emerald-500 text-white' 
                      : milestone.status === 'secured' 
                      ? 'bg-teal-500 text-white' 
                      : milestone.status === 'disputed'
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}>
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-800 text-sm">{milestone.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{milestone.description}</p>
                    <span className={`inline-block text-[10px] font-bold uppercase tracking-wider mt-1 px-1.5 py-0.5 rounded ${
                      milestone.status === 'released'
                        ? 'bg-emerald-50 text-emerald-700'
                        : milestone.status === 'secured'
                        ? 'bg-teal-50 text-teal-700'
                        : milestone.status === 'disputed'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {milestone.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Release Escrow Action button */}
            {milestones[0].status === 'secured' && milestones[2].status !== 'released' && (
              <button 
                onClick={handleReleaseFunds}
                className="mt-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold py-2.5 rounded-eight transition-colors shadow-sm"
              >
                Release Secure Escrow Funds
              </button>
            )}
          </div>

          {/* VA Checkout Payment Card */}
          <div className="bg-white border border-slate-200 rounded-sixteen overflow-hidden shadow-sm">
            <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <span className="font-display font-bold text-slate-800 text-sm">Virtual Account Payment</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setSelectedBank('bca')}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded ${selectedBank === 'bca' ? 'bg-bank-bca text-white' : 'bg-slate-100 text-slate-600'}`}
                >
                  BCA
                </button>
                <button 
                  onClick={() => setSelectedBank('mandiri')}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded ${selectedBank === 'mandiri' ? 'bg-bank-mandiriBlue text-white border border-bank-mandiriGold/30' : 'bg-slate-100 text-slate-600'}`}
                >
                  Mandiri
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs text-slate-500 font-medium">Recipient Bank</p>
                <p className="text-sm font-bold text-slate-800 mt-0.5">
                  {selectedBank === 'bca' ? 'Bank Central Asia (BCA)' : 'Bank Mandiri'}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500 font-medium">Virtual Account Number</p>
                <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-eight px-3 py-2 mt-1">
                  <span className="font-mono font-bold text-slate-800 tracking-wider">
                    {selectedBank === 'bca' ? '8249-1642-8668-3032' : '1042-8668-2642-8032'}
                  </span>
                  <button 
                    onClick={() => copyToClipboard(selectedBank === 'bca' ? '8249164286683032' : '1042866826428032')}
                    className="text-xs font-semibold text-teal-600 hover:text-teal-700 px-2 py-1"
                  >
                    {isCopied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Total Amount</p>
                  <p className="text-lg font-black text-slate-900">$45.00</p>
                </div>
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold px-2 py-1 rounded">
                  Pending Transfer
                </div>
              </div>
            </div>
          </div>

          {/* AI Dispute Settlement Proposer */}
          {milestones.some(m => m.status === 'disputed') && (
            <div className="bg-white border border-rose-200 rounded-sixteen p-6 shadow-sm space-y-4 bg-rose-50/10">
              <h3 className="font-display font-bold text-rose-800 text-sm flex items-center gap-1.5">
                <span>⚠️</span> AI Dispute Mediation Panel
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                AI recommends a partial refund based on the dispute evidence. Propose a fair split refund to settle instantly.
              </p>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>Buyer Refund: {refundSliderValue}%</span>
                  <span>Traveler: {100 - refundSliderValue}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={refundSliderValue}
                  onChange={(e) => setRefundSliderValue(Number(e.target.value))}
                  className="w-full accent-rose-500 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <button 
                onClick={() => {
                  setOrbState('thinking');
                  setTimeout(() => {
                    setOrbState('verified');
                    setMilestones(prev => prev.map(m => ({ ...m, status: 'released' })));
                    setMessages(prev => [...prev, {
                      id: Date.now().toString(),
                      sender: 'ai',
                      text: `⚖️ AI Advisor: Settlement reached! Instantly refunded ${refundSliderValue}% to Buyer, and released ${100 - refundSliderValue}% to Traveler. Escrow case closed.`,
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    }]);
                  }, 1200);
                }}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold py-2.5 rounded-eight transition-colors shadow-sm"
              >
                Propose Settlement Share
              </button>
            </div>
          )}

        </aside>

      </div>

      {/* Floating Animated Glassmorphic Ambient Orb */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative group">
          
          {/* Outer Pulsing Glow */}
          <div className={`absolute -inset-1.5 rounded-full blur-md opacity-75 transition-all duration-500 ${
            orbState === 'thinking' 
              ? 'bg-teal-400 animate-pulse' 
              : orbState === 'verified'
              ? 'bg-emerald-400 animate-ping'
              : orbState === 'alert'
              ? 'bg-rose-400 animate-pulse'
              : 'bg-teal-200 group-hover:scale-105'
          }`}></div>
          
          {/* Glassmorphic Orb Body */}
          <div className="relative w-14 h-14 rounded-full bg-white/70 backdrop-blur-xl border border-white/40 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105">
            {/* Pulsing Core */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
              orbState === 'thinking'
                ? 'bg-teal-500 scale-90 animate-pulse'
                : orbState === 'verified'
                ? 'bg-emerald-500 scale-100'
                : orbState === 'alert'
                ? 'bg-rose-500 scale-95'
                : 'bg-teal-600 hover:bg-teal-500'
            }`}>
              {/* Inner symbol depending on state */}
              {orbState === 'thinking' && (
                <svg className="animate-spin h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              )}
              {orbState === 'verified' && (
                <span className="text-white text-xs font-bold">✓</span>
              )}
              {orbState === 'alert' && (
                <span className="text-white text-xs font-bold">!</span>
              )}
              {orbState === 'idle' && (
                <span className="text-white text-[10px] font-bold">AI</span>
              )}
            </div>
          </div>
          
          {/* Hover tooltip */}
          <div className="absolute right-16 bottom-2 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-eight shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            AI Advisor Status: <span className="font-bold capitalize">{orbState}</span>
          </div>

        </div>
      </div>

    </div>
  );
}
