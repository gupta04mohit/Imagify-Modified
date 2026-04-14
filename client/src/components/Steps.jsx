// src/components/Steps.jsx
import React from "react";
import { stepsData } from "../assets/assets";
import { motion } from "framer-motion";

const Steps = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center px-4 my-24"
    >
      {/* Title */}
      <motion.h2
        className="text-3xl font-bold text-center text-white sm:text-4xl lg:text-5xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        How <span className="gradient-text">AI Magic</span> Works ✨
      </motion.h2>

      <p className="mt-4 mb-12 text-base text-center sm:text-lg text-dark-300">
        Transform your ideas into stunning visuals in seconds.
      </p>

      {/* Steps List */}
      <div className="w-full max-w-3xl space-y-5">
        {stepsData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-5 p-6 transition-all duration-400 cursor-default sm:p-7 glass-card rounded-2xl group"
          >
            {/* Step number + icon */}
            <div className="relative flex items-center justify-center flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-accent-violet/20 to-accent-pink/20 group-hover:from-accent-violet/30 group-hover:to-accent-pink/30 transition-all duration-300">
              <img
                src={item.icon}
                alt={item.title}
                className="object-contain w-7 h-7 drop-shadow-md"
              />
              <span className="absolute -top-2 -right-2 flex items-center justify-center w-6 h-6 text-[10px] font-bold text-white rounded-full bg-gradient-to-r from-accent-pink to-accent-violet">
                {index + 1}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 text-sm sm:text-base text-dark-300">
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
