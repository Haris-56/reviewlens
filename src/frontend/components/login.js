import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";

import Modal from "./Modal";

const LoginComponent = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "ReviewLens | Login";
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isModalOpen, setModalOpen] = useState(false);
  const [modalMessageType, setModalMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const openModal = (messageType) => {
    setModalMessageType(messageType);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  async function submit(e) {
    e.preventDefault();
    if (!email || !password) return;
    
    setLoading(true);
    try {
      const res = await axios.post("/login", { email, password });
      
      if (res.data === "exist") {
        sessionStorage.setItem('userEmail', email);
        navigate("/home", { state: { id: email } });
      } else if (res.data === "notexist") {
        openModal("User Not Found");
      } else if (res.data === "wrongpassword") {
        openModal("Wrong Password");
      } else {
        openModal("Unexpected Error");
      }
    } catch (e) {
      console.log(e);
      openModal("Unexpected Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-primary text-white tech-grid relative flex items-center justify-center p-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-400/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-lg relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-sky-500/20 mb-6 font-outfit">
             <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
             <span className="text-xs font-bold tracking-widest uppercase text-sky-400">Secure Access</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-outfit mb-4">Welcome Back</h1>
          <p className="text-text-secondary">Enter your credentials to access your dashboard</p>
        </div>

        <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/20 to-cyan-500/20 rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
          
          <form onSubmit={submit} className="relative space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold font-outfit text-white/60 ml-1 uppercase tracking-wider">Email Address</label>
              <div className="relative group/input">
                <FiMail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-sky-400 transition-colors" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/10 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all font-medium"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-end mb-1">
                <label className="text-sm font-bold font-outfit text-white/60 ml-1 uppercase tracking-wider">Password</label>
                <button type="button" className="text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors">Forgot Password?</button>
              </div>
              <div className="relative group/input">
                <FiLock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-sky-400 transition-colors" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/10 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all font-medium"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 py-2">
              <input type="checkbox" id="remember" className="w-5 h-5 rounded-lg border-white/10 bg-white/5 text-sky-500 focus:ring-sky-500/20 transition-all" />
              <label htmlFor="remember" className="text-sm font-medium text-text-secondary cursor-pointer">Remember me for 30 days</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sky-500 hover:bg-sky-400 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-sky-500/25 flex items-center justify-center gap-3 group/btn active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-transparent px-4 text-white/20 font-bold tracking-widest">or continue with</span></div>
            </div>

            <button type="button" className="w-full glass hover:bg-white/5 text-white font-bold py-4 rounded-2xl border-white/10 transition-all flex items-center justify-center gap-3 active:scale-95">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span>Google Account</span>
            </button>
          </form>
        </div>

        <p className="text-center mt-10 text-text-secondary font-medium">
          Don't have an account?{" "}
          <RouterLink to="/signup" className="text-sky-400 font-bold hover:text-sky-300 transition-colors uppercase tracking-wider text-sm ml-1">
            Sign up for free
          </RouterLink>
        </p>
      </div>

      <Modal
        isOpen={isModalOpen}
        closeModal={closeModal}
        messageType={modalMessageType}
      />
    </div>
  );
};

export default LoginComponent;
