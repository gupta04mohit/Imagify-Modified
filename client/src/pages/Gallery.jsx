import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Sync with local storage used in Result page
    const saved = localStorage.getItem("recentImages");
    if (saved) {
      setImages(JSON.parse(saved));
    }
  }, []);

  const handleDelete = (idx) => {
    const updated = images.filter((_, i) => i !== idx);
    setImages(updated);
    localStorage.setItem("recentImages", JSON.stringify(updated));
    toast.info("Image removed from your local gallery.");
  };

  const downloadImage = (url) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = "imagify-art.png";
    link.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen px-4 py-24 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16 border-b border-white/5 pb-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            My <span className="gradient-text">Masterpieces</span>
          </h1>
          <p className="text-dark-300 mt-2">A curated collection of your AI-generated visions.</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-dark-500 uppercase tracking-widest">Storage Status</span>
            <span className="text-sm font-semibold text-white">{images.length} / 50 Slots used</span>
          </div>
          <button
            onClick={() => navigate("/result")}
            className="px-6 py-3 rounded-xl bg-accent-violet hover:bg-accent-pink text-white font-bold transition-all shadow-glow-violet hover:scale-105"
          >
            Generate New
          </button>
        </div>
      </div>

      {images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {images.map((item, idx) => (
            <motion.div
              key={idx}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-dark-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src={item.url}
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-50"
                alt="Gen"
              />

              {/* Overlay with info */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-xs text-white/60 mb-1 font-mono">{new Date(item.date).toLocaleDateString()}</p>
                <p className="text-sm font-medium text-white mb-6 line-clamp-3 leading-relaxed italic">
                  "{item.prompt}"
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => downloadImage(item.url)}
                    className="flex-1 py-3 text-xs font-bold text-white bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                    Save
                  </button>
                  <button
                    onClick={() => handleDelete(idx)}
                    className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-500/20 text-red-500 hover:bg-red-500 transition-all hover:text-white"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-40 bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10">
          <div className="w-20 h-20 bg-dark-800 rounded-full flex items-center justify-center mb-6 ring-1 ring-white/10">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-dark-500">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white">Your gallery is empty</h2>
          <p className="text-dark-400 mt-2 mb-8">Start bringing your visions to life with our AI engine.</p>
          <button
            onClick={() => navigate("/result")}
            className="px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-neutral-200 transition-all"
          >
            Generate First Image
          </button>
        </div>
      )}

      {/* Premium Tips section */}
      <div className="mt-40 bg-gradient-to-tr from-accent-violet/10 to-transparent p-10 rounded-[2.5rem] border border-white/5 flex flex-col md:flex-row items-center gap-10">
        <div className="p-5 bg-accent-violet/20 rounded-3xl shrink-0">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-violet">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Pro Tip: Mastering Prompts</h3>
          <p className="text-dark-400 leading-relaxed">
            Try using specific photographic terms like <span className="text-white font-medium">"bokeh"</span>, <span className="text-white font-medium">"rim lighting"</span>, or <span className="text-white font-medium">"wide-angle lens"</span>.
            Combining these with specific artist styles will dramatically increase the professional quality of your generations.
          </p>
        </div>
      </div>

    </motion.div>
  );
};

export default Gallery;
