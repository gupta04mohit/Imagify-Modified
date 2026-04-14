// src/components/Navbar.jsx
import React, { useContext, useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { user, setShowLogin, logout, credit } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Pricing", path: "/buy" },
    { name: "Create", path: "/result" }
  ];

  return (
    <nav
      className={`sticky top-0 z-50 flex items-center justify-between py-4 px-4 sm:px-8 md:px-12 lg:px-20 xl:px-28 transition-all duration-500 ${
        scrolled
          ? "bg-dark-900/80 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 group shrink-0">
        <img
          src={assets.logo}
          alt="Imagify logo"
          className="transition-all duration-300 w-28 sm:w-32 lg:w-36 group-hover:opacity-80 brightness-0 invert"
        />
      </Link>

      {/* Middle Links (Hidden on very small screens) */}
      <ul className="hidden md:flex items-center justify-center gap-8 glass rounded-full px-8 py-2.5">
        {navLinks.map((link, idx) => {
          const isActive = location.pathname === link.path;
          return (
            <li key={idx}>
              <Link
                to={link.path}
                className={`text-sm font-medium transition-all duration-300 ${
                  isActive ? "text-white" : "text-dark-300 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Right Section */}
      <div className="shrink-0 flex justify-end">
        {user ? (
          // Logged-in User View
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Credits Button */}
            <button
              onClick={() => navigate("/buy")}
              className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 glass rounded-full transition-all duration-300 hover:bg-white/10 group"
            >
              <img
                className="w-5 h-5 transition-transform group-hover:rotate-12"
                src={assets.credit_star}
                alt="Credit icon"
                loading="lazy"
              />
              <p className="text-xs font-medium sm:text-sm text-dark-100">
                Credits: <span className="gradient-text font-semibold">{credit}</span>
              </p>
            </button>

            {/* Profile Dropdown */}
            <div className="relative group cursor-pointer">
              {/* Profile Trigger Button */}
              <div className="flex items-center gap-2 pr-3 rounded-full glass hover:bg-white/10 transition-all duration-300 pl-1 py-1 ring-1 ring-white/5 hover:ring-white/20">
                <img
                  src={assets.profile_icon}
                  className="w-8 h-8 object-cover rounded-full"
                  alt="Profile"
                />
                <p className="text-sm font-medium text-white max-w-[100px] truncate hidden sm:block">
                  {user.name}
                </p>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white opacity-50 group-hover:opacity-100 transition-all hidden sm:block">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>

              {/* Dropdown Menu */}
              <div className="absolute top-full right-0 z-20 hidden pt-2 w-48 group-hover:block">
                <ul className="p-2 m-0 text-sm bg-dark-800/95 backdrop-blur-xl rounded-2xl shadow-glow-violet ring-1 ring-white/10 flex flex-col gap-1">
                  {/* User Info Header block */}
                  <div className="px-3 py-3 border-b border-white/5 mb-1 flex flex-col gap-1 cursor-default">
                    <p className="text-sm text-white font-semibold truncate leading-tight">{user.name}</p>
                    <p className="text-[11px] text-dark-400 truncate leading-tight">Member Account</p>
                    
                    <div className="mt-2.5 flex items-center justify-between text-xs font-semibold px-2.5 py-1.5 bg-dark-900 rounded-lg border border-white/10 shadow-inner">
                      <span className="text-dark-300">Available Credits</span>
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-accent-blue">{credit}</span>
                    </div>
                  </div>
                  <li
                    onClick={() => navigate("/gallery")}
                    className="flex items-center gap-2 px-3 py-2.5 transition-all rounded-xl cursor-pointer text-dark-200 hover:bg-white/10 hover:text-white"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                    </svg>
                    My Gallery
                  </li>
                  <li
                    onClick={() => navigate("/result")}
                    className="flex items-center gap-2 px-3 py-2.5 transition-all rounded-xl cursor-pointer text-dark-200 hover:bg-white/10 hover:text-white"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                    AI Workbench
                  </li>
                  <li
                    onClick={() => navigate("/buy")}
                    className="flex items-center gap-2 px-3 py-2.5 transition-all rounded-xl cursor-pointer text-dark-200 hover:bg-white/10 hover:text-white"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <line x1="2" y1="10" x2="22" y2="10" />
                    </svg>
                    Buy Credits
                  </li>
                  <li
                    onClick={() => { navigate("/"); setTimeout(() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }), 100); }}
                    className="flex items-center gap-2 px-3 py-2.5 transition-all rounded-xl cursor-pointer text-dark-200 hover:bg-white/10 hover:text-white"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                    Help & FAQ
                  </li>
                  <div className="h-[1px] bg-white/5 my-1" />
                  <li
                    onClick={logout}
                    className="flex items-center gap-2 px-3 py-2.5 transition-all rounded-xl cursor-pointer text-red-400 hover:bg-red-500/10 hover:text-red-300"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Logout
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          // Guest View (Not logged in)
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => navigate("/buy")}
              aria-label="Go to subscription plans"
              className="px-4 py-2 text-sm transition-all duration-300 rounded-full sm:px-5 sm:text-base glass text-dark-200 hover:bg-white/10 hover:text-white"
            >
              Pricing
            </button>
            <button
              onClick={() => setShowLogin(true)}
              aria-label="Open login popup"
              className="relative px-6 py-2 text-sm font-medium text-white transition-all duration-300 overflow-hidden rounded-full sm:px-8 sm:text-base btn-gradient hover:shadow-glow-violet hover:scale-105"
            >
              <span>Login</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
