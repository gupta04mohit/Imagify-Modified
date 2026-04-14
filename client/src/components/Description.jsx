// src/components/Description.jsx
import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const Description = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative flex flex-col items-center justify-center p-6 my-24 md:px-16 overflow-hidden"
    >
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-violet/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Title Section */}
      <h2 className="text-3xl font-bold text-center text-white sm:text-4xl lg:text-5xl">
        Generate <span className="gradient-text">AI Images</span>
      </h2>
      <p className="mt-3 mb-12 text-center text-dark-300 text-lg">
        Bring Creative Vision to Life
      </p>

      {/* Content Section */}
      <div className="relative flex flex-col items-center gap-10 md:flex-row md:gap-16">
        {/* Image with glow border */}
        <motion.div
          className="relative group"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-accent-pink via-accent-violet to-accent-blue rounded-2xl blur-lg opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
          <img
            src={assets.sample_img_2}
            alt="AI generated sample"
            className="relative rounded-2xl shadow-glass w-80 xl:w-96 ring-1 ring-white/10"
            loading="lazy"
          />
        </motion.div>

        <div className="text-center md:text-left max-w-lg">
          <h3 className="mb-5 text-2xl font-bold md:text-3xl text-white leading-snug">
            Introducing the AI Website – Your Ultimate{" "}
            <span className="gradient-text-warm">Text-to-Image</span> Generator
          </h3>

          <p className="mb-5 leading-relaxed text-dark-300">
            Effortlessly bring your ideas to life with our free AI image
            generator. Transform your text into stunning visuals in seconds.
            Imagine, describe, and see your vision come alive instantly.
          </p>

          <p className="leading-relaxed text-dark-400">
            Type a text prompt, and our advanced AI will generate high-quality
            images in seconds. From product visuals to character designs and
            portraits — even non-existent concepts come to life effortlessly.
            Unleash limitless creativity with our AI technology.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default Description;
