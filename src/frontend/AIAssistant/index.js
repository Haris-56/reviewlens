import React, { useState } from 'react';

import { FiSend, FiCpu, FiUser, FiMoreVertical } from 'react-icons/fi';
import Navbar from '../Navbar/navbar'; // Keep Navbar import as it's used

const AIAssistant = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm your AI shopping assistant. I can help you find products, compare prices, and analyze reviews across multiple platforms. What are you looking for today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = {
      role: 'user',
      content: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });
      const data = await response.json();
      setMessages(prev => [...prev, data]);
    } catch (error) {
      console.error('Chat Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-primary text-white tech-grid relative">
      <Navbar />
      
      <div className="pt-32 pb-10 container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold font-outfit mb-4">
            AI Shopping <span className="text-gradient">Assistant</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-3xl mx-auto">
            Ask me anything about products, prices, or reviews. I'll help you make the best purchasing decisions.
          </p>
        </div>

        {/* Chat Container */}
        <div className="glass rounded-[2rem] border-white/10 shadow-2xl flex flex-col h-[600px] relative overflow-hidden">
          {/* Chat Header */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/20">
                <FiCpu className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="font-bold font-outfit text-white">AI Shopping Assistant</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  <p className="text-xs text-emerald-400 font-bold uppercase tracking-widest">Online</p>
                </div>
              </div>
            </div>
            <button className="p-2 text-white/40 hover:text-white transition-colors">
              <FiMoreVertical size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                <div className={`flex gap-4 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'user' ? 'bg-cyan-400/20 text-cyan-400' : 'bg-sky-500 text-white'
                  }`}>
                    {msg.role === 'user' ? <FiUser /> : <FiCpu />}
                  </div>
                  
                  <div className="space-y-1">
                    <div className={`p-5 rounded-2xl font-medium leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user' 
                        ? 'bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-lg' 
                        : 'bg-white/5 border border-white/10 text-white/90 shadow-inner'
                    }`}>
                      {msg.content}
                    </div>

                    <p className={`text-[10px] font-bold text-white/20 uppercase tracking-widest ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-white/5 bg-white/5">
            <form onSubmit={handleSendMessage} className="relative group">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about products, prices, or reviews..."
                className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-6 pr-16 text-white placeholder:text-white/20 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all font-medium"
              />
              <button 
                type="submit"
                disabled={loading}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-sky-500 hover:bg-sky-400 text-white rounded-xl flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-sky-500/20 disabled:opacity-50"
              >
                {loading ? <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : <FiSend size={18} />}
              </button>
            </form>
          </div>

        </div>

        {/* Suggested Queries */}
        <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fade-in" style={{animationDelay: '0.4s'}}>
            {["Find laptops under 150,000", "Best wireless headphones", "Compare iPhone 15 vs Samsung S24", "Price trends for MacBook Pro"].map((query) => (
              <button key={query} className="px-5 py-2.5 glass rounded-xl text-xs font-bold text-white/60 hover:text-sky-400 hover:border-sky-500/30 transition-all active:scale-95">
                {query}
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
