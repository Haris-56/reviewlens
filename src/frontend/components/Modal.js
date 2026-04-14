import React from "react";
import { FiAlertTriangle, FiX, FiInfo, FiSlash, FiShieldOff } from "react-icons/fi";

const Modal = ({ isOpen, closeModal, messageType }) => {
  const getIcon = () => {
    switch (messageType) {
      case "Wrong Password":
      case "Wrong Details":
        return <FiShieldOff className="text-rose-400 w-12 h-12" />;
      case "User Not Found":
        return <FiInfo className="text-sky-400 w-12 h-12" />;
      case "Unexpected Error":
        return <FiAlertTriangle className="text-amber-400 w-12 h-12" />;
      default:
        return <FiSlash className="text-white/20 w-12 h-12" />;
    }
  };

  const getTitle = () => {
    switch (messageType) {
      case "Wrong Password":
        return "Incorrect Password";
      case "User Not Found":
        return "Account Not Found";
      case "Unexpected Error":
        return "System Error";
      case "Please agree to the Terms of Use and Privacy Policy":
        return "Consent Required";
      case "Wrong Details":
        return "Invalid Information";
      case "Password and confirm password do not match":
        return "Mismatch Detected";
      case "Password must be at least 8 characters long":
        return "Complexity Error";
      default:
        return "Notification";
    }
  };

  const getMessage = () => {
    switch (messageType) {
      case "Wrong Password":
        return "The security key you provided does not match our records. Please verify and try again.";
      case "User Not Found":
        return "We couldn't locate an account associated with this identifier. Double-check your email.";
      case "Unexpected Error":
        return "Our AI engine encountered an intermittent pulse interruption. Please refresh and retry.";
      case "Please agree to the Terms of Use and Privacy Policy":
        return "To proceed with our AI analysis, you must accept our operational protocols and privacy standards.";
      case "Wrong Details":
        return "One or more data points provided are incompatible with our verification system.";
      case "Password and confirm password do not match":
        return "The security strings must be identical for successful encryption. Please re-enter.";
      case "Password must be at least 8 characters long":
        return "For maximum security, your password must contain at least 8 characters.";
      default:
        return messageType || "Action required to continue your session.";
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={closeModal}
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-md glass p-8 md:p-10 rounded-[2.5rem] border-white/10 shadow-2xl animate-in zoom-in-95 duration-300">
        <button
          type="button"
          className="absolute top-6 right-6 text-white/20 hover:text-white transition-colors"
          onClick={closeModal}
        >
          <FiX size={24} />
        </button>

        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/5 rounded-3xl mb-8 border border-white/5">
            {getIcon()}
          </div>

          <h3 className="text-2xl font-bold font-outfit text-white mb-4">
            {getTitle()}
          </h3>
          
          <p className="text-text-secondary leading-relaxed mb-10 font-medium px-2">
            {getMessage()}
          </p>

          <button
            type="button"
            className="w-full py-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-2xl transition-all shadow-xl shadow-sky-500/20 active:scale-95"
            onClick={closeModal}
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;

