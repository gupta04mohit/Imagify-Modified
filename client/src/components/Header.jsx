import React, { useContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { user, setShowLogin } = useContext(AppContext);
  const navigate = useNavigate();
  const [heroPrompt, setHeroPrompt] = useState("");

  // Dynamic text array for heading
  const words = ["Art", "Magic", "Reality", "Visions"];
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2500); // Change word every 2.5 seconds
    return () => clearInterval(interval);
  }, [words.length]);

  const handleHeroGenerate = (e) => {
    if (e) e.preventDefault();
    if (user) {
      navigate("/result", { state: { initialPrompt: heroPrompt } });
    } else {
      setShowLogin(true);
    }
  };

  // Extended gallery for variety
  const galleryImages = [
    assets.sample_img_1,
    assets.sample_img_2,
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1614728263952-84ea206f99b6?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=600&auto=format&fit=crop"
  ];

  return (
    <header className="relative flex flex-col items-center justify-center pt-12 pb-6 text-center min-h-[85vh]">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-accent-violet/30 via-accent-pink/20 to-transparent rounded-full blur-[140px] pointer-events-none" />
      
      {/* Floating Sparkles in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
         <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-pulse" />
         <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse delay-700" />
         <div className="absolute top-1/2 right-10 w-1 h-1 bg-white rounded-full animate-pulse delay-1000" />
      </div>

      {/* Social Proof & Version Badge */}
      <motion.div
        className="relative flex items-center gap-4 mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.8 }}
      >
        {/* Avatars group for social proof */}
        <div className="flex -space-x-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-7 h-7 rounded-full border-2 border-dark-900 bg-dark-800 overflow-hidden ring-1 ring-white/10">
              <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <div className="h-4 w-[1px] bg-white/10" />
        <div className="flex items-center gap-2 px-4 py-1.5 text-[10px] font-bold tracking-widest uppercase transition-all duration-700 glass rounded-full text-accent-pink border border-accent-pink/20 hover:bg-accent-pink/5 hover:border-accent-pink/40 shadow-[0_0_20px_rgba(236,72,153,0.1)]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-accent-pink"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-pink"></span>
          </span>
          Imagify v2.1 Beta
        </div>
      </motion.div>

      {/* Header Heading */}
      <motion.h1
        className="relative max-w-[320px] mx-auto text-5xl sm:text-6xl md:text-7xl lg:text-8xl sm:max-w-[850px] leading-[1] font-extrabold text-white tracking-tighter drop-shadow-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Generate your next
        <br />
        <div className="inline-block relative min-w-[3ch] lg:min-w-[4ch] text-left align-bottom h-[1.1em]">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentWord}
              initial={{ opacity: 0, rotateX: 90 }}
              animate={{ opacity: 1, rotateX: 0 }}
              exit={{ opacity: 0, rotateX: -90 }}
              transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
              className="absolute top-0 left-0 gradient-text whitespace-nowrap"
            >
              {words[currentWord]}
            </motion.span>
          </AnimatePresence>
          <span className="opacity-0">Visions</span>
        </div>
        {" "}with AI
      </motion.h1>

      <motion.p
        className="max-w-xl mx-auto mt-8 text-base sm:text-lg leading-relaxed text-dark-300 relative font-medium opacity-90"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        The world's most advanced text-to-image engine. 
        <span className="text-white"> Create, remix, and export</span> cinematic visuals in seconds.
      </motion.p>

      {/* Premium Hero Input Box */}
      <motion.div
        className="relative w-full max-w-2xl mt-12 px-4 group"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-accent-pink/20 via-accent-violet/20 to-accent-blue/20 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-1000 group-focus-within:opacity-100" />
        
        <form 
          onSubmit={handleHeroGenerate}
          className="relative flex items-center w-full p-1.5 overflow-hidden bg-white/[0.03] backdrop-blur-3xl rounded-[2.2rem] border border-white/10 hover:border-white/20 transition-all duration-500 shadow-2xl focus-within:ring-2 focus-within:ring-accent-violet/30"
        >
          <input 
            type="text" 
            placeholder="A futuristic city with flying neon cars..."
            value={heroPrompt}
            onChange={(e) => setHeroPrompt(e.target.value)}
            className="flex-1 w-full bg-transparent border-none outline-none text-white px-8 py-5 text-sm md:text-base placeholder:text-dark-500 font-medium"
          />
          <button 
            type="submit"
            className="flex items-center justify-center gap-2 h-[52px] px-8 font-bold text-white transition-all rounded-full bg-white text-black hover:bg-neutral-200 active:scale-95 shadow-lg mx-1"
          >
            <span className="text-black">Generate</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-black">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </form>
      </motion.div>

      {/* Suggested Quick Tags */}
      <motion.div 
        className="flex flex-wrap justify-center gap-3 mt-8 bg-white/[0.02] p-2 rounded-2xl border border-white/5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        {["Cyberpunk", "Pixel Art", "3D Render", "Oil Painting"].map((tag, idx) => (
          <button 
            key={idx}
            onClick={() => setHeroPrompt(tag)}
            className="px-4 py-1.5 text-[11px] font-bold transition-all duration-300 rounded-xl border border-white/5 bg-white/5 text-dark-400 hover:text-white hover:border-white/20 hover:bg-white/10 uppercase tracking-widest"
          >
            {tag}
          </button>
        ))}
      </motion.div>

      {/* Infinite Animated Gallery Masked */}
      <div className="relative w-full mt-12 mb-6 pointer-events-none overflow-hidden mask-horizontal-fade">
        <motion.div
          className="flex gap-4 md:gap-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {/* Double the array to create seamless loop */}
          {[...galleryImages, ...galleryImages].map((url, index) => (
            <div key={index} className="relative group w-28 h-28 md:w-44 md:h-44 lg:w-56 lg:h-56 rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
              <img
                src={url}
                alt="AI Art"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent opacity-60" />
            </div>
          ))}
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
