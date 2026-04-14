import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../Navbar/navbar';
import { FiArrowLeft, FiShoppingCart, FiExternalLink, FiBarChart2, FiCheck, FiX, FiAward, FiInfo, FiHeart } from 'react-icons/fi';
import ReactApexChart from 'react-apexcharts';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [watchlistStatus, setWatchlistStatus] = useState('idle'); // idle, adding, added
  const userEmail = sessionStorage.getItem('userEmail');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error('Product not found');
        const data = await res.json();
        setProduct(data);
        
        // Record History
        if (userEmail) {
            fetch('/api/history', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userEmail, productId: id, action: 'Viewed Comparison' })
            });
        }
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, userEmail]);

  const addToWatchlist = async () => {
    if (!userEmail) return navigate('/login');
    setWatchlistStatus('adding');
    try {
      const res = await fetch('/api/watchlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userEmail, productId: id })
      });
      if (res.ok) setWatchlistStatus('added');
      else setWatchlistStatus('idle');
    } catch (e) {
      setWatchlistStatus('idle');
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#050811] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sky-500"></div>
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-[#050811] text-white flex flex-col items-center justify-center p-4">
      <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
      <button onClick={() => navigate('/dashboard')} className="px-6 py-2 bg-sky-600 rounded-lg">Back to Dashboard</button>
    </div>
  );

  const chartOptions = {
    chart: { type: 'donut', background: 'transparent' },
    labels: ['Positive', 'Neutral', 'Negative'],
    colors: ['#10b981', '#94a3b8', '#ef4444'],
    stroke: { show: false },
    legend: { position: 'bottom', labels: { colors: '#94a3b8' } },
    plotOptions: { pie: { donut: { size: '75%', labels: { show: true, total: { show: true, label: 'Sentiment', color: '#fff' } } } } },
    dataLabels: { enabled: false }
  };

  const chartSeries = [product.sentiment?.positive || 0, product.sentiment?.neutral || 0, product.sentiment?.negative || 0];

  return (
    <div className="min-h-screen bg-[#050811] text-white pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-28 max-w-7xl">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group font-bold text-sm tracking-widest uppercase"
        >
          <FiArrowLeft className="group-hover:-translate-x-2 transition-transform" />
          Back to Market
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="glass rounded-[2.5rem] p-8 flex items-center justify-center relative overflow-hidden aspect-square border-white/5">
                <div className="absolute top-6 right-6">
                    <span className="bg-sky-500/10 text-sky-400 px-4 py-1.5 rounded-full text-xs font-bold border border-sky-500/20 uppercase tracking-widest backdrop-blur-md">
                        {product.category}
                    </span>
                </div>
                <img 
                    src={product.imageUrl} 
                    alt={product.title} 
                    onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400'}
                    className="max-w-[80%] max-h-[80%] object-contain hover:scale-110 transition-transform duration-700" 
                />
            </div>

            <div className="glass rounded-[2rem] p-8 border-white/5 bg-gradient-to-br from-white/5 to-transparent">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <FiBarChart2 className="text-sky-400" /> Deep Sentiment Analysis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="h-[250px]">
                        <ReactApexChart options={chartOptions} series={chartSeries} type="donut" height="100%" />
                    </div>
                    <div className="space-y-6">
                        <p className="text-slate-400 text-sm leading-relaxed font-medium">
                            {product.sentiment?.summary}
                        </p>
                        <div className="space-y-3">
                            {product.sentiment?.pros?.slice(0, 3).map((pro, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
                                    <FiCheck /> {pro}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-black text-white leading-tight font-outfit">
                    {product.title}
                </h1>
                <div className="flex items-center gap-6 text-slate-500 text-sm font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-2"><FiAward className="text-amber-400" /> {product.specs?.brand || 'Premium'}</span>
                    <span className="flex items-center gap-2"><FiCheck className="text-emerald-400" /> Verified Data</span>
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Live Pricing comparison (PKR)</h3>
                <div className="grid gap-4">
                    {[
                        { name: 'Daraz', id: 'daraz', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Daraz_Logo.png', color: 'orange-500' },
                        { name: 'Amazon', id: 'amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', color: 'amber-500' },
                        { name: 'eBay', id: 'ebay', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg', color: 'blue-500' }
                    ].map(plt => (
                        <div key={plt.id} className="glass rounded-3xl p-6 flex items-center justify-between group hover:border-white/20 transition-all border-white/5 hover:bg-white/5">
                            <div className="flex items-center gap-6">
                                <div className={`w-14 h-14 bg-${plt.color}/10 rounded-2xl flex items-center justify-center border border-${plt.color}/20 group-hover:scale-105 transition-transform`}>
                                    <img src={plt.logo} className="w-10 grayscale group-hover:grayscale-0 transition-all brightness-0 invert" alt={plt.name} />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{plt.name} Global</p>
                                    <p className="text-2xl font-black text-white">{product.platformPrices?.[plt.id] || 'N/A'}</p>
                                </div>
                            </div>
                            <a 
                                href={product.platformPrices?.[plt.id] !== 'N/A' ? (product.url !== '#' ? product.url : product.searchUrls?.[plt.id]) : '#'} 
                                target="_blank" 
                                rel="noreferrer" 
                                className={`p-4 rounded-2xl bg-${plt.color} hover:shadow-lg shadow-${plt.color}/20 transition-all active:scale-90 ${product.platformPrices?.[plt.id] === 'N/A' ? 'opacity-20 pointer-events-none' : ''}`}
                            >
                                <FiExternalLink className="text-white" />
                            </a>
                        </div>
                    ))}
                </div>
            </div>

            <div className="glass rounded-[2rem] p-8 border-white/5">
                <h3 className="text-xl font-bold mb-6">Technical Specs</h3>
                <div className="grid grid-cols-2 gap-4">
                    {Object.entries(product.specs || {}).map(([key, val]) => (
                        <div key={key} className="p-4 bg-white/5 rounded-2xl border border-white/5">
                            <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">{key}</p>
                            <p className="text-sm font-black text-white">{val}</p>
                        </div>
                    ))}
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[10px] uppercase font-bold text-slate-500 mb-1">Region</p>
                        <p className="text-sm font-black text-white">Pakistan</p>
                    </div>
                </div>
            </div>

            <button 
                onClick={addToWatchlist}
                disabled={watchlistStatus !== 'idle'}
                className={`w-full py-5 rounded-[2rem] font-black text-lg transition-all flex items-center justify-center gap-3 shadow-2xl active:scale-95 ${
                    watchlistStatus === 'added' ? 'bg-emerald-500 text-white' : 'bg-sky-500 hover:bg-sky-400 text-white shadow-sky-500/20'
                }`}
            >
                {watchlistStatus === 'adding' ? <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div> : 
                 watchlistStatus === 'added' ? <><FiCheck /> Tracked in Watchlist</> : <><FiHeart /> Add to Shopping Watchlist</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
