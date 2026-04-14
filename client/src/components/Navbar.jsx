// src/components/Navbar.jsx
import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { user, setShowLogin, logout, credit } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between py-4 transition-all duration-300 shadow-sm bg-white/80 backdrop-blur-md">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <img
          src={assets.logo}
          alt="Imagify logo"
          className="transition-transform w-28 sm:w-32 lg:w-40 hover:scale-105"
        />
      </Link>

      {/* Right Section */}
      <div>
        {user ? (
          // Logged-in User View
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Credits Button */}
            <button
              onClick={() => navigate("/buy")}
              className="flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-blue-100 text-gray-700 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-md"
            >
              <img
                className="w-5 h-5"
                src={assets.credit_star}
                alt="Credit icon"
                loading="lazy"
              />
              <p className="text-xs font-medium sm:text-sm">
                Credits: {credit}
              </p>
            </button>

            {/* Greeting */}
            <p className="hidden text-sm text-gray-600 sm:block">
              Hi, <span className="font-medium text-gray-800">{user.name}</span>
            </p>

            {/* Profile Dropdown */}
            <div className="relative group">
              <img
                src={assets.profile_icon}
                className="w-10 h-10 transition-transform duration-200 rounded-full cursor-pointer drop-shadow hover:scale-105"
                alt="Profile"
              />
              {/* Dropdown Menu */}
              <div className="absolute top-0 right-0 z-20 hidden pt-12 group-hover:block">
                <ul className="p-2 m-0 text-sm text-gray-700 bg-white border rounded-md shadow-md">
                  <li
                    onClick={logout}
                    className="px-3 py-1.5 cursor-pointer hover:bg-gray-100 rounded-md"
                  >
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
              className="px-4 py-2 text-sm text-pink-700 transition-colors rounded-full sm:px-5 sm:text-base bg-pink-50 hover:bg-pink-100"
            >
              Subscription
            </button>
            <button
              onClick={() => setShowLogin(true)}
              aria-label="Open login popup"
              className="px-6 py-2 text-sm font-medium text-white transition-all duration-300 bg-blue-700 rounded-full sm:px-8 sm:text-base hover:bg-blue-800 hover:shadow-md"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;


