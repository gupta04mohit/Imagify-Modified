// src/components/Testimonials.jsx
import React from "react";
import { assets, testimonialsData } from "../assets/assets";
import { motion } from "framer-motion";

const Testimonials = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative flex flex-col items-center justify-center px-6 py-20"
    >
      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent-pink/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <motion.h2
        className="mb-3 text-3xl font-bold text-center text-white sm:text-4xl lg:text-5xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        What Our <span className="gradient-text">Users Say</span> 💬
      </motion.h2>
      <p className="mb-14 text-base text-center sm:text-lg text-dark-300">
        Real feedback from people who turned ideas into visuals with Imagify.
      </p>

      {/* Testimonials Grid */}
      <div className="grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {testimonialsData.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="relative p-7 glass-card rounded-2xl group overflow-hidden"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-violet/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex flex-col items-center text-center">
              {/* Profile image with ring */}
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-gradient-to-r from-accent-pink to-accent-violet rounded-full blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-500 scale-110" />
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="relative object-cover w-16 h-16 rounded-full ring-2 ring-white/10 group-hover:ring-accent-violet/40 transition-all duration-300"
                />
              </div>

              <h3 className="text-base font-semibold text-white">
                {testimonial.name}
              </h3>
              <p className="mb-3 text-xs text-dark-400">{testimonial.role}</p>

              {/* Rating Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array(testimonial.stars || 0)
                  .fill()
                  .map((_, i) => (
                    <img
                      key={i}
                      src={assets.rating_star}
                      alt="star"
                      className="w-4 h-4"
                    />
                  ))}
              </div>

              <p className="text-sm leading-relaxed text-dark-300">
                &ldquo;{testimonial.text}&rdquo;
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Testimonials;
