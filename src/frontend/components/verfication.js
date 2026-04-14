import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiShield, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';



const VerificationPage = () => {
  useEffect(() => {
    document.title = "ReviewLens | Verification";
  }, []);
  
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { email } = useParams();

  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/verify-otp-and-register', {
        email,
        password: '',
        otp,
      });

      if (response.status === 200) {
        navigate('/home');
      }
    } catch (err) {
      setError('Invalid verification code. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary text-white tech-grid relative flex items-center justify-center p-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="w-full max-w-md relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-sky-500/20 mb-8 font-outfit">
           <FiShield className="text-sky-400" />
           <span className="text-xs font-bold tracking-widest uppercase text-sky-400">Identity Verification</span>
        </div>
        
        <h1 className="text-4xl font-bold font-outfit mb-4">Confirm Email</h1>
        <p className="text-text-secondary mb-10 leading-relaxed">
          We've sent a 6-digit verification code to <br />
          <span className="text-white font-bold">{email}</span>
        </p>

        <div className="glass p-8 md:p-10 rounded-[2.5rem] border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/20 to-cyan-500/20 rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
          
          <form onSubmit={verifyOtp} className="relative space-y-8">
            <div className="space-y-4">
              <label className="text-xs font-bold font-outfit text-white/40 uppercase tracking-[0.2em]">Enter 6-Digit Code</label>
              <input
                type="text"
                maxLength="6"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="000000"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 text-center text-4xl font-bold tracking-[0.5em] text-sky-400 placeholder:text-white/5 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-rose-400 text-sm font-bold bg-rose-500/5 p-4 rounded-xl border border-rose-500/20 animate-in fade-in slide-in-from-top-1">
                <FiAlertCircle className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || otp.length < 6}
              className="w-full bg-sky-500 hover:bg-sky-400 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-sky-500/25 flex items-center justify-center gap-3 group active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Verify Identity</span>
                  <FiCheckCircle className="group-hover:scale-110 transition-transform" />
                </>
              )}
            </button>

            <p className="text-xs text-text-secondary font-medium">
              Didn't receive the code? {" "}
              <button type="button" className="text-sky-400 font-bold hover:text-sky-300 transition-colors uppercase tracking-widest ml-1">Resend Code</button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VerificationPage;

