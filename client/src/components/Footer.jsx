import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="w-full mt-20 border-t border-gray-200 bg-gradient-to-b from-white to-gray-50">
      <div className="flex flex-col items-center justify-between gap-8 px-6 py-10 md:flex-row">

        {/* Logo */}
        <img
          src={assets.logo}
          alt="Imagify logo"
          className="object-contain transition-all cursor-pointer w-36 sm:w-44 hover:opacity-90 hover:scale-105"
        />

        {/* Copyright */}
        <p className="flex-1 text-sm leading-relaxed text-center text-gray-600 md:text-left md:pl-6 md:border-l md:border-gray-300">
          © {new Date().getFullYear()} <b><i>Mohit Gupta</i></b> — All rights reserved.
        </p>

        {/* Social Media Links */}
        <div className="flex items-center gap-4">

          {/* Instagram */}
          <a
            href="https://www.instagram.com/mohitgupta__04?igsh=MTI0bGRjOHgxYTduaw=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2 transition-all bg-white rounded-full shadow-sm hover:shadow-md hover:bg-gray-100"
          >
            <img
              src={assets.instagram_icon}
              alt="Instagram"
              width={28}
              className="transition-transform hover:scale-110"
            />
          </a>

          {/* Twitter */}
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="p-2 transition-all bg-white rounded-full shadow-sm hover:shadow-md hover:bg-gray-100"
          >
            <img
              src={assets.twitter_icon}
              alt="Twitter"
              width={28}
              className="transition-transform hover:scale-110"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;