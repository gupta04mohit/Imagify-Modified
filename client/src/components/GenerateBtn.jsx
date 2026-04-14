// src/components/GenerateBtn.jsx
import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const GenerateBtn = () => {
  const navigate = useNavigate();
  const { user, setShowLogin } = useContext(AppContext);

  const onClickHandler = () => {
    if (user) {
      navigate("/result");
    } else {
      setShowLogin(true);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
      className="relative w-full py-10 md:py-12 px-4 flex flex-col items-center justify-center overflow-hidden rounded-[3rem] bg-gradient-to-b from-dark-800/20 to-transparent border border-white/5 my-2"
    >
      {/* Dynamic Animated Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-accent-pink/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-accent-violet/10 rounded-full blur-[100px] animate-pulse delay-700" />
      
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      {/* Title with extra weight */}
      <motion.h2 
        className="relative z-10 text-4xl md:text-5xl lg:text-7xl font-extrabold text-white text-center tracking-tighter mb-8 max-w-4xl leading-[1.1]"
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        Your next masterpiece is <br className="hidden sm:block" />
        just <span className="gradient-text">one prompt away.</span>
      </motion.h2>

      <motion.p 
        className="relative z-10 text-dark-300 text-lg md:text-xl font-medium mb-12 max-w-2xl text-center opacity-80"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        Join thousands of creators who are already bringing their wildest imaginations to life.
      </motion.p>

      {/* Premium CTA Button */}
      <motion.div
        className="relative z-10 group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-accent-pink via-accent-violet to-accent-blue rounded-full blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
        <button
          onClick={onClickHandler}
          className="relative flex items-center justify-center gap-4 px-12 py-5 text-xl font-bold text-black bg-white rounded-full transition-all duration-300 shadow-2xl hover:bg-neutral-100"
        >
          <span>Start Generating Now</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </motion.div>

      {/* Secondary micro-links */}
      <motion.div
        className="relative z-10 mt-10 flex items-center gap-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <button 
          onClick={() => navigate("/buy")}
          className="text-sm font-bold text-dark-400 hover:text-white transition-colors uppercase tracking-[0.2em]"
        >
          View Pricing Plans
        </button>
        <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
        <button 
          onClick={() => navigate("/explore")}
          className="text-sm font-bold text-dark-400 hover:text-white transition-colors uppercase tracking-[0.2em]"
        >
          Explore Gallery
        </button>
      </motion.div>

    </motion.section>
  );
};

export default GenerateBtn;
