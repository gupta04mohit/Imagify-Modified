import React, { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    question: "How does Imagify work?",
    answer: "Imagify uses advanced generative AI models (like Stable Diffusion) to understand your text prompts and synthesize them into high-quality visual art in seconds. Simply type what you want to see, and watch the magic happen."
  },
  {
    question: "Are the generated images copyright-free?",
    answer: "Yes, images generated on Imagify using paid plans come with full commercial rights. You can use them for marketing, projects, merchandising, and more without worrying about attribution."
  },
  {
    question: "How do credits work?",
    answer: "You spend 1 credit per image generation. When you sign up, you get a small bundle of free credits. You can recharge your account anytime by purchasing a subscription plan."
  },
  {
    question: "Can I generate specific art styles like anime or 3D?",
    answer: "Absolutely! Our prompt dashboard features built-in quick style modifiers. You can choose from Cyberpunk, Photorealistic, Watercolor, Anime, and more, or just describe the style directly in your prompt."
  },
  {
    question: "What happens if I type a negative prompt?",
    answer: "Negative prompts explicitly tell our AI what NOT to include in your image. For example, typing 'blurry, low quality' in the advanced settings ensures the AI avoids generating hazy imagery."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="relative flex flex-col items-center justify-center px-4 py-20 mx-auto max-w-4xl"
      id="faq"
    >
      {/* Glow */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-accent-blue/10 rounded-full blur-[100px] pointer-events-none" />

      <h2 className="mb-4 text-3xl font-bold text-center text-white sm:text-4xl lg:text-5xl">
        Frequently Asked <span className="gradient-text">Questions</span>
      </h2>
      <p className="mb-12 text-base text-center text-dark-300">
        Everything you need to know about the product and billing.
      </p>

      <div className="w-full space-y-4">
        {faqData.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <motion.div
              key={index}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isActive ? "bg-dark-800/80 border-accent-violet/50 shadow-glow-violet" : "glass"
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left text-white focus:outline-none"
                onClick={() => setActiveIndex(isActive ? null : index)}
              >
                <span className="font-semibold">{item.question}</span>
                <div className={`flex items-center justify-center w-8 h-8 rounded-full bg-white/5 transition-transform duration-300 ${isActive ? "rotate-180 bg-accent-violet/20 text-accent-violet" : "text-dark-300"}`}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </button>
              
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-sm text-dark-300 leading-relaxed border-t border-white/5 pt-4">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default FAQ;
