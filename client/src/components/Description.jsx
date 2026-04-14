// src/components/Description.jsx
import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const Description = () => {
  return (
    <motion.section
      initial={{ opacity: 0.2, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center p-6 my-24 md:px-28"
    >
      {/* Title Section */}
      <h1 className="text-3xl font-semibold text-center sm:text-4xl">
        Generate AI Images
      </h1>
      <p className="mb-8 text-center text-gray-500">
        Bring Creative Vision to Life
      </p>

      {/* Content Section */}
      <div className="flex flex-col items-center gap-8 md:flex-row md:gap-14">
        <img
          src={assets.sample_img_2}
          alt="AI generated sample"
          className="rounded-lg shadow-md w-80 xl:w-96"
          loading="lazy"
        />

        <div className="text-center md:text-left">
          <h2 className="max-w-lg mb-4 text-2xl font-semibold md:text-3xl">
            Introducing the AI Website – Your Ultimate Text-to-Image Generator
          </h2>

          <p className="mb-4 leading-relaxed text-gray-600">
            Effortlessly bring your ideas to life with our free AI image
            generator. Transform your text into stunning visuals in seconds.
            Imagine, describe, and see your vision come alive instantly.
          </p>

          <p className="leading-relaxed text-gray-600">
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

