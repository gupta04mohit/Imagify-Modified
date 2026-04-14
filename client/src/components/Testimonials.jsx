// src/components/Testimonials.jsx
import React from "react";
import { assets, testimonialsData } from "../assets/assets";
import { motion } from "framer-motion";

const Testimonials = () => {
  return (
    <motion.section
      initial={{ opacity: 0.2, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center px-6 py-16 md:py-24 bg-gradient-to-b from-white via-gray-50 to-white"
    >
      {/* Header */}
      <h1 className="mb-3 text-3xl font-bold text-center text-gray-800 sm:text-4xl">
        What Our Users Say 💬
      </h1>
      <p className="mb-12 text-base text-center text-gray-500 sm:text-lg">
        Real feedback from people who turned ideas into visuals with Imagify.
      </p>

      {/* Testimonials Grid */}
      <div className="grid w-full max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonialsData.map((testimonial, index) => (
          <motion.div
            key={index}
         whileHover={{ scale: 1.04, y: -5, boxShadow: "0px 8px 25px rgba(0,0,0,0.1)" }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="p-8 transition-all duration-300 border border-gray-100 shadow-sm bg-white/80 backdrop-blur-sm rounded-2xl hover:shadow-lg"
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="object-cover w-20 h-20 mb-3 border border-gray-200 rounded-full shadow-sm"
              />
              <h2 className="text-lg font-semibold text-gray-800">
                {testimonial.name}
              </h2>
              <p className="mb-3 text-sm text-gray-500">{testimonial.role}</p>

              {/* Rating Stars */}
              <div className="flex mb-3">
                {Array(testimonial.stars || 0)
                  .fill()
                  .map((_, i) => (
                    <img
                      key={i}
                      src={assets.rating_star}
                      alt="star"
                      className="w-5 h-5"
                    />
                  ))}
              </div>

              <p className="text-sm leading-relaxed text-gray-600">
                “{testimonial.text}”
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Testimonials;
