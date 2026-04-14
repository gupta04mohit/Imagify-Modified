import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="relative z-10 w-full mt-24 border-t border-white/5 bg-[#0a0a0c]">
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Left: Branding & Status */}
          <div className="flex flex-col items-center md:items-start gap-4 flex-1">
            <img
              src={assets.logo}
              alt="Imagify logo"
              className="object-contain w-28 brightness-0 invert opacity-70 hover:opacity-100 transition-opacity"
            />
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">System Operational</span>
            </div>
          </div>

          {/* Center: Copyright & Legal */}
          <div className="flex flex-col items-center gap-2 flex-1">
            <p className="text-xs text-dark-400 font-medium">
              © {new Date().getFullYear()} <span className="text-white font-semibold">Imagify AI</span>. Crafted by <a href="https://www.instagram.com/mohitgupta__04" target="_blank" rel="noreferrer" className="text-accent-pink hover:underline">Mohit Gupta</a>
            </p>
            <div className="flex items-center gap-6 text-[11px] text-dark-500 uppercase tracking-tighter">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>

          {/* Right: Social Presence */}
          <div className="flex items-center justify-end gap-3 flex-1">
            <a 
              href="https://www.instagram.com/mohitgupta__04" 
              target="_blank" 
              rel="noreferrer"
              className="group flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 border border-white/5 hover:border-accent-pink/50 hover:bg-accent-pink/5 transition-all duration-300"
            >
              <img src={assets.instagram_icon} alt="Instagram" className="w-4 h-4 brightness-0 invert opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
            <a 
              href="https://x.com/MohitGupta_04" 
              target="_blank" 
              rel="noreferrer"
              className="group flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 border border-white/5 hover:border-accent-blue/50 hover:bg-accent-blue/5 transition-all duration-300"
            >
              <img src={assets.twitter_icon} alt="Twitter" className="w-4 h-4 brightness-0 invert opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
            <a 
              href="#" 
              className="group flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 border border-white/5 hover:border-accent-violet/50 hover:bg-accent-violet/5 transition-all duration-300"
            >
              <img src={assets.facebook_icon} alt="Facebook" className="w-4 h-4 brightness-0 invert opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;