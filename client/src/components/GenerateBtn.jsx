// src/components/GenerateBtn.jsx
import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const GenerateBtn = () => {
  const navigate = useNavigate();

  return (
    <motion.section
      initial={{ opacity: 0.2, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="pb-20 text-center"
    >
      {/* Title */}
      <h1 className="py-6 mt-4 text-2xl font-semibold text-neutral-800 md:text-3xl lg:text-4xl md:py-16">
        See the Magic. Try Now ✨
      </h1>

      {/* CTA Button */}
      <button
        onClick={() => navigate("/buy")}
        className="inline-flex items-center gap-3 px-10 py-3 m-auto text-white transition-transform duration-300 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400"
        aria-label="Go to subscription page"
      >
        Subscription
        <img
          src={assets.star_group}
          alt="Star group decoration"
          className="w-auto h-6"
          loading="lazy"
        />
      </button>
    </motion.section>
  );
};

export default GenerateBtn;

