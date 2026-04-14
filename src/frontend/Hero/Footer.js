import React from 'react';
import { FiSearch, FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5 overflow-hidden relative">
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center">
                <FiSearch className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold font-outfit text-white">ReviewLens</span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed mb-8">
              AI-powered shopping insights platform that helps you compare prices, 
              analyze reviews, and make confident purchasing decisions across multiple e-commerce platforms.
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <FiGithub />
              </button>
              <button className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <FiTwitter />
              </button>
              <button className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all">
                <FiInstagram />
              </button>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-white font-bold font-outfit mb-6">Platform</h4>
            <ul className="space-y-4">
              <li><a href="/dashboard" className="text-sm text-text-secondary hover:text-sky-400 transition-colors">Dashboard</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-sky-400 transition-colors">AI Assistant</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-sky-400 transition-colors">Price Tracking</a></li>
              <li><a href="#" className="text-sm text-text-secondary hover:text-sky-400 transition-colors">Sentiment Analysis</a></li>
            </ul>
          </div>

          {/* Team Links */}
          <div>
            <h4 className="text-white font-bold font-outfit mb-6">Team</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li>M Ahmad Rasheed</li>
              <li>M Ashar</li>
              <li>Hanzla Yousaf</li>
              <li className="pt-2 text-xs opacity-50">Final Year Project 2025</li>
            </ul>
          </div>

          {/* Newsletter/Contact placeholder */}
          <div>
             <h4 className="text-white font-bold font-outfit mb-6">Development</h4>
             <p className="text-sm text-text-secondary leading-relaxed">
               Built with React, Tailwind CSS & AI.
               FAST National University, CFD Campus.
             </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-text-secondary">
            © {currentYear} Review Lens. Built with React, Tailwind CSS & AI.
          </p>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-sky-500/5 rounded-full blur-[80px]"></div>
    </footer>
  );
};

export default Footer;

