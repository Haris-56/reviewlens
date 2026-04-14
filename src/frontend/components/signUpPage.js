import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { FiUser, FiMail, FiLock, FiArrowRight } from "react-icons/fi";

import Modal from "./Modal";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessageType, setModalMessageType] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleCheckboxChange = () => {
    setAgreeTerms(!agreeTerms);
  };

  const openModal = (messageType) => {
    setModalMessageType(messageType);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  async function submit(e) {
    e.preventDefault();

    if (password.length < 8) {
      openModal("Password must be at least 8 characters long");
      return;
    }

    if (!/^[a-zA-Z]/.test(email)) {
      openModal("Email must start with an alphabet");
      return;
    }

    if (!agreeTerms) {
      openModal("Please agree to the Terms of Use and Privacy Policy");
      return;
    }

    if (password.trim() !== confirmPassword.trim()) {
      openModal("Password and confirm password do not match");
      return;
    }    

    try {
      setLoading(true);

      const response = await axios.post("/signup", {
        email,
        password,
        firstName,
        surname,
      });

      if (response.data.includes("notexist")) {
        const verificationResponse = await axios.post(
          "/send-verification-email",
          {
            email,
          }
        );

        if (verificationResponse.status === 200) {
          sessionStorage.setItem("userFirstName", firstName);
          sessionStorage.setItem("userSurname", surname);
          sessionStorage.setItem("userEmail", email);

          setLoading(false);
          navigate(`/verification/${email}`);
        } else {
          setLoading(false);
          openModal("Error Sending Verification Email");
        }
      } else if (response.data === "exist") {
        setLoading(false);
        openModal("User Already Exists");
      }
    } catch (e) {
      setLoading(false);
      openModal("Wrong Details");
      console.log(e);
    }
  }

  useEffect(() => {
    document.title = "ReviewLens | Sign Up";
  }, []);

  return (
    <div className="min-h-screen bg-primary text-white tech-grid relative flex items-center justify-center p-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-400/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-2xl relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-sky-500/20 mb-6 font-outfit">
             <FiUser className="text-sky-400" />
             <span className="text-xs font-bold tracking-widest uppercase text-sky-400">Join ReviewLens</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-outfit mb-4">Create Account</h1>
          <p className="text-text-secondary">Start your AI-powered shopping journey today</p>
        </div>

        <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/10 to-cyan-500/10 rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
          
          <form onSubmit={submit} className="relative space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold font-outfit text-white/60 ml-1 uppercase tracking-wider">First Name</label>
                <div className="relative group/input">
                  <FiUser className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-sky-400 transition-colors" />
                  <input
                    type="text"
                    required
                    placeholder="John"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/10 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all font-medium"
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold font-outfit text-white/60 ml-1 uppercase tracking-wider">Surname</label>
                <div className="relative group/input">
                  <FiUser className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-sky-400 transition-colors" />
                  <input
                    type="text"
                    required
                    placeholder="Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/10 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all font-medium"
                    onChange={(e) => setSurname(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold font-outfit text-white/60 ml-1 uppercase tracking-wider">Email Address</label>
              <div className="relative group/input">
                <FiMail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-sky-400 transition-colors" />
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/10 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all font-medium"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold font-outfit text-white/60 ml-1 uppercase tracking-wider">Password</label>
                <div className="relative group/input">
                  <FiLock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-sky-400 transition-colors" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/10 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all font-medium"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold font-outfit text-white/60 ml-1 uppercase tracking-wider">Confirm Password</label>
                <div className="relative group/input">
                  <FiLock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within/input:text-sky-400 transition-colors" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-white placeholder:text-white/10 focus:border-sky-500/50 focus:ring-4 focus:ring-sky-500/10 transition-all font-medium"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 py-2">
              <input 
                type="checkbox" 
                id="terms" 
                onChange={handleCheckboxChange}
                className="w-5 h-5 rounded-lg border-white/10 bg-white/5 text-sky-500 focus:ring-sky-500/20 transition-all" 
              />
              <label htmlFor="terms" className="text-sm font-medium text-text-secondary cursor-pointer">
                I accept the <button type="button" className="text-sky-400 hover:underline">Terms of Use</button> & <button type="button" className="text-sky-400 hover:underline">Privacy Policy</button>
              </label>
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
                  <span>Create Account</span>
                  <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center mt-8 text-text-secondary font-medium">
          Already have an account?{" "}
          <RouterLink to="/login" className="text-sky-400 font-bold hover:text-sky-300 transition-colors uppercase tracking-wider text-sm ml-1">
            Login Now
          </RouterLink>
        </p>
      </div>

      <Modal
        isOpen={modalOpen}
        closeModal={closeModal}
        messageType={modalMessageType}
      />
    </div>
  );
};

export default RegisterPage;

