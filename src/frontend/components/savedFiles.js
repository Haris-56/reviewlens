import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/navbar';
import { FiClock, FiExternalLink, FiTrash2, FiActivity, FiBox } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function SavedFiles() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const userEmail = sessionStorage.getItem('userEmail');
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "History | ReviewLens";
    if (userEmail) fetchHistory();
    else setLoading(false);
  }, [userEmail]);

  const fetchHistory = async () => {
    try {
      const res = await fetch(`/api/history/${userEmail}`);
      const data = await res.json();
      setHistory(data);
    } catch (e) {
      console.error('History fetch error:', e);
    } finally {
      setLoading(false);
    }
  };

  const getTimeLabel = (ts) => {
    const d = new Date(ts);
    const now = new Date();
    const diff = Math.floor((now - d) / 60000);
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff/60)}h ago`;
    return d.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-primary text-white tech-grid pt-32 pb-20">
      <Navbar />
      
      <div className="container px-6 mx-auto relative z-10 max-w-5xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-sky-500/20 mb-6 font-outfit">
             <FiClock className="text-sky-400" />
             <span className="text-xs font-bold tracking-widest uppercase text-sky-400">Activity Analytics</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black font-outfit mb-4">Your <span className="text-gradient">Activity</span></h1>
          <p className="text-slate-400 max-w-2xl mx-auto font-medium">Revisit your past comparisons and search trends across the electronic marketplace.</p>
        </div>

        <div className="space-y-6">
          {loading ? (
             [1,2,3].map(i => <div key={i} className="glass h-32 rounded-3xl animate-pulse"></div>)
          ) : history.length > 0 ? (
            history.map((record, index) => (
                <div key={index} className="glass p-8 rounded-[2rem] border-white/5 group hover:border-sky-500/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-sky-500 text-2xl group-hover:bg-sky-500/10 transition-all overflow-hidden p-2">
                      <img 
                        src={record.imageUrl} 
                        onError={(e) => e.target.style.display = 'none'} 
                        className="w-full h-full object-contain" 
                        alt="Product" 
                      />
                      <FiActivity className="absolute group-hover:opacity-0 transition-opacity" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1 group-hover:text-sky-400 transition-colors line-clamp-1">{record.title}</h3>
                      <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-500">
                        <span className="flex items-center gap-1"><FiClock size={12}/> {getTimeLabel(record.timestamp)}</span>
                        <span className="text-emerald-500">{record.action || 'Analyzed'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-8 border-t md:border-t-0 border-white/5 pt-6 md:pt-0">
                    <div className="text-right">
                      <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Market Price</p>
                      <p className="text-2xl font-black text-white">{record.platformPrices?.daraz || record.platformPrices?.amazon || 'N/A'}</p>
                    </div>
                    <button 
                        onClick={() => navigate(`/product/${record._id}`)}
                        className="p-5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white transition-all active:scale-95 shadow-xl shadow-sky-500/10"
                    >
                        <FiExternalLink />
                    </button>
                  </div>
                </div>
            ))
          ) : (
            <div className="text-center py-24 glass rounded-[3rem] border-white/5 opacity-50 space-y-4">
              <FiBox size={48} className="mx-auto text-slate-600" />
              <p className="text-xl italic font-medium">No recent activity found. Start exploring products to see your history here!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
