// src/components/Steps.jsx
import React from "react";
import { stepsData } from "../assets/assets";
import { motion } from "framer-motion";

const Steps = () => {
  return (
    <motion.section
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center px-4 my-24"
    >
      {/* Title */}
      <h1 className="inline-flex items-center justify-center gap-2 px-10 py-3 text-2xl font-bold text-gray-800 transition-transform duration-500 border border-gray-400 rounded-full sm:px-16 md:px-20 sm:text-3xl lg:text-4xl bg-white/70 backdrop-blur-sm hover:scale-105">
        How AI Magic Works ✨
      </h1>

      <p className="mt-4 mb-10 text-base text-center text-gray-600 sm:text-lg">
        Transform your ideas into stunning visuals in seconds.
      </p>

      {/* Steps List */}
      <div className="w-full max-w-3xl space-y-5">
        {stepsData.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-4 p-5 transition-all duration-300 border border-gray-200 shadow-sm cursor-default sm:p-6 bg-white/40 backdrop-blur-md rounded-xl hover:shadow-lg"
          >
            <img
              src={item.icon}
              alt={item.title}
              className="object-contain w-10 h-10 sm:w-12 sm:h-12"
            />
            <div>
              <h2 className="text-lg font-semibold text-gray-800 sm:text-xl">
                {item.title}
              </h2>
              <p className="mt-1 text-sm text-gray-500 sm:text-base">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Steps;

