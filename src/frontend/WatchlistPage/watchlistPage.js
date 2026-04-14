import React, { useState, useEffect } from 'react';
import Navbar from '../Navbar/navbar';
import { FiPlus, FiX, FiActivity, FiArrowRight, FiTrash2, FiBox } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function Watchlist() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const [tags, setTags] = useState([]);
  const userEmail = sessionStorage.getItem('userEmail');
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "ReviewLens | Watchlist";
    if (userEmail) fetchWatchlist();
    else setLoading(false);
  }, [userEmail]);

  const fetchWatchlist = async () => {
    try {
      const res = await fetch(`/api/watchlist/${userEmail}`);
      const data = await res.json();
      setProducts(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const removeFromWatchlist = async (productId) => {
    try {
      await fetch('/api/watchlist', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userEmail, productId })
      });
      setProducts(products.filter(p => p._id !== productId));
    } catch (e) { console.error(e); }
  };

  const handleAddTag = () => {
    if (inputValue.trim() !== '') {
      setTags([...tags, inputValue.trim()]);
      setInputValue('');
    }
  };

  return (
    <div className="min-h-screen bg-primary text-white tech-grid pt-32 pb-20">
      <Navbar />
      
      <div className="container px-6 mx-auto relative z-10 max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-sky-500/20 mb-6 font-outfit">
             <FiActivity className="text-sky-400" />
             <span className="text-xs font-bold tracking-widest uppercase text-sky-400">Personalized Insights</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black font-outfit mb-4">Your <span className="text-gradient">Watchlist</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto font-medium">Track your favorite products and monitor price drops across Amazon, eBay, and Daraz.</p>
        </div>

        {/* Custom Tracking Tags */}
        <div className="max-w-xl mx-auto mb-20">
          <div className="glass p-2 rounded-2xl border-white/10 flex items-center shadow-2xl focus-within:border-sky-500/30 transition-all">
            <input
              type="text"
              placeholder="Track keyword (e.g. 'iPhone 15 Deal')..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
              className="flex-1 bg-transparent border-none focus:ring-0 text-white px-5 py-3 placeholder:text-white/20 font-bold"
            />
            <button onClick={handleAddTag} className="p-3 bg-sky-500 hover:bg-sky-400 text-white rounded-xl transition-all shadow-lg shadow-sky-500/20"><FiPlus size={20} /></button>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            {tags.map((tag, i) => (
                <span key={i} className="px-4 py-1.5 glass rounded-full text-[10px] font-black uppercase text-sky-400 flex items-center gap-2">
                    {tag} <FiX className="cursor-pointer" onClick={() => setTags(tags.filter((_, idx) => idx !== i))} />
                </span>
            ))}
          </div>
        </div>

        {/* Dynamic Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
                [1,2,3].map(i => <div key={i} className="glass h-80 rounded-[2.5rem] animate-pulse"></div>)
            ) : products.length > 0 ? (
                products.map(p => (
                    <div key={p._id} className="group glass rounded-[2.5rem] overflow-hidden p-6 border-white/5 hover:border-sky-500/30 transition-all flex flex-col">
                        <div className="relative aspect-square rounded-[2rem] bg-white/5 mb-6 flex items-center justify-center">
                            <img 
                                src={p.imageUrl} 
                                alt={p.title} 
                                onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400'}
                                className="max-w-[70%] max-h-[70%] object-contain group-hover:scale-110 transition-transform duration-700" 
                            />
                            <button 
                                onClick={() => removeFromWatchlist(p._id)}
                                className="absolute top-4 right-4 p-3 bg-rose-500/10 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all scale-0 group-hover:scale-100 shadow-xl"
                            >
                                <FiTrash2 />
                            </button>
                        </div>
                        <div className="flex-1 space-y-4">
                            <div>
                                <p className="text-[10px] font-black text-sky-400 uppercase tracking-[0.2em] mb-1">{p.category}</p>
                                <h3 className="text-lg font-black text-white line-clamp-2 leading-tight">{p.title}</h3>
                            </div>
                            <div className="flex items-center justify-between border-t border-white/5 pt-4">
                                <span className="text-xl font-black">{p.platformPrices?.daraz || p.platformPrices?.amazon || 'N/A'}</span>
                                <button 
                                    onClick={() => navigate(`/product/${p._id}`)}
                                    className="p-3 bg-white/5 rounded-xl text-sky-400 hover:bg-sky-500 hover:text-white transition-all"
                                >
                                    <FiArrowRight />
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <div className="col-span-full py-20 text-center glass rounded-[3rem] border-white/5 opacity-50 space-y-4">
                    <FiBox size={48} className="mx-auto" />
                    <p className="text-xl italic font-medium">Your watchlist is currently empty. Start adding tracked items from our catalog!</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
