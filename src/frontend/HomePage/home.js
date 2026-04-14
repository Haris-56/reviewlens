import React, { useState, useEffect } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { FiSearch, FiZap, FiTrendingUp, FiArrowRight, FiBox } from "react-icons/fi";
import Navbar from "../Navbar/navbar";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "ReviewLens | Home";
    fetchFeatured();
  }, []);

  const fetchFeatured = async () => {
    try {
      const res = await fetch('/api/products?limit=8');
      const data = await res.json();
      setFeatured(data.products || []);
    } catch (err) {
      console.error("Error fetching featured products:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter') navigate(`/dashboard?q=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white tech-grid relative pt-32 pb-20 overflow-hidden">
      <Navbar />
      
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-sky-500/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-400/5 rounded-full blur-[120px] translate-y-1/4 -translate-x-1/4 pointer-events-none"></div>
      
      <div className="container px-6 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border-sky-500/20 mb-8 animate-fade-in">
            <FiZap className="text-sky-400 fill-sky-400/20" />
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-sky-400">Multi-Platform Intelligence</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold font-outfit mb-8 tracking-tighter leading-none">
            Find the <span className="text-white/40">Best</span> <br/> <span className="text-gradient">Deals</span>
          </h1>
          <p className="text-text-secondary text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Comparing Amazon, eBay, and Daraz across the Pakistani market with real-time sentiment analysis.
          </p>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto relative group">
            <div className="absolute -inset-2 bg-sky-500/20 rounded-[2.5rem] blur-2xl opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
            <div className="relative flex items-center glass border-white/10 rounded-[2rem] p-2 focus-within:border-sky-500/50 transition-all shadow-2xl bg-black/40">
              <div className="pl-8 text-white/20">
                <FiSearch size={24} />
              </div>
              <input
                type="text"
                placeholder="What are you looking for?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
                className="w-full bg-transparent border-none focus:ring-0 text-white px-6 py-5 text-lg font-medium"
              />
              <button 
                onClick={() => navigate(`/dashboard?q=${encodeURIComponent(searchTerm)}`)}
                className="px-10 py-5 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-bold rounded-2xl transition-all active:scale-95 whitespace-nowrap"
              >
                Explore
              </button>
            </div>
          </div>
        </div>

        {/* Featured Section */}
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
             <h2 className="text-2xl font-bold font-outfit tracking-wider uppercase text-white">Trending Insights</h2>
             <RouterLink to="/dashboard" className="text-sky-400 flex items-center gap-2 hover:gap-3 transition-all font-bold text-sm">
                View All Catalog <FiArrowRight />
             </RouterLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading ? (
              [1,2,3,4].map(i => <div key={i} className="glass h-80 rounded-[2rem] animate-pulse"></div>)
            ) : featured.map((item, idx) => (
              <div key={idx} 
                onClick={() => navigate(`/product/${item._id}`)}
                className="group glass glass-hover rounded-[2.5rem] overflow-hidden p-4 border-white/5 cursor-pointer shadow-xl transition-all"
              >
                <div className="relative aspect-square rounded-[1.8rem] overflow-hidden mb-6 bg-white/5 flex items-center justify-center">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} className="max-w-[70%] max-h-[70%] object-contain group-hover:scale-110 transition-transform duration-700" />
                  ) : (
                    <FiBox size={40} className="text-slate-700" />
                  )}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">{item.category}</span>
                  </div>
                </div>
                
                <div className="px-2 pb-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-1 mb-2">
                    {item.title}
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-black text-white">{item.platformPrices?.daraz || item.platformPrices?.amazon || 'N/A'}</span>
                    <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
                      <FiTrendingUp /> {item.sentiment?.positive}% Pos.
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
