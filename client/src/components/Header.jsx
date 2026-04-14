// src/components/Header.jsx
import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { user, setShowLogin } = useContext(AppContext);
  const navigate = useNavigate();

  const onClickHandler = () => {
    if (user) {
      navigate("/result");
    } else {
      setShowLogin(true);
    }
  };

  return (
    <header className="flex flex-col items-center justify-center my-20 text-center">
      {/* Tagline badge */}
      <motion.div
        className="inline-flex items-center gap-2 px-6 py-1 text-sm font-medium transition-all duration-700 bg-white border rounded-full text-stone-500 border-neutral-400 hover:scale-105"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <p>Best Transform Words into Art</p>
        <img src={assets.star_icon} alt="Star icon" className="h-4" loading="lazy" />
      </motion.div>

      {/* Heading */}
      <motion.h1
        className="max-w-[300px] mx-auto mt-10 text-4xl sm:text-6xl sm:max-w-[600px] leading-snug text-neutral-800"
        initial={{ opacity: 0.2, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Transform Words into{" "}
        <motion.span
          className="font-extrabold text-pink-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.5 }}
        >
          Art
        </motion.span>{" "}
        in seconds.
      </motion.h1>

      {/* Subtext */}
      <motion.p
        className="max-w-xl mx-auto mt-5 text-gray-600"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Unleash boundless creativity with AI – turn your thoughts into stunning
        visual art instantly. Just type, and watch the magic unfold.
      </motion.p>

      {/* CTA Button */}
      <motion.button
        onClick={onClickHandler}
        className="flex items-center gap-2 px-12 py-2.5 mt-8 text-lg font-medium text-white transition-transform bg-gradient-to-r from-pink-600 to-rose-500 rounded-full hover:scale-105 hover:shadow-[0_0_15px_rgba(236,72,153,0.4)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Generate Images
        <img
          className="w-auto h-6"
          src={assets.star_group}
          alt="Stars"
          loading="lazy"
        />
      </motion.button>

      {/* Image Preview Row */}
      <motion.div
        className="flex flex-wrap justify-center gap-3 mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <motion.img
            key={index}
            src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1}
            alt={`Generated sample ${index + 1}`}
            className="transition-transform duration-300 rounded cursor-pointer hover:scale-105 max-sm:w-12"
            whileHover={{ scale: 1.05 }}
            loading="lazy"
            width={70}
            height={70}
          />
        ))}
      </motion.div>

      {/* Footer text */}
      <motion.p
        className="mt-2 text-neutral-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        Generated images from <b>Imagify</b>
      </motion.p>
    </header>
  );
};

export default Header;


