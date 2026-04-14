import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CATEGORIES = ["All", "Digital Art", "Photography", "Anime", "3D Render", "Watercolor", "Cinematic"];

const COMMUNITY_IMAGES = [
  { img: assets.sample_img_1, prompt: "A breathtaking, photorealistic highly detailed cyberpunk cityscape at sunset with flying neon cars, cinematic lighting, 8k resolution, unreal engine 5 render", category: "Cinematic" },
  { img: assets.sample_img_2, prompt: "A hyper-realistic, stunning futuristic cyberpunk street market in the rain with glowing neon signs and cinematic lighting, unreal engine 5 render, highly detailed", category: "Digital Art" },
  { img: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&q=80&w=1000", prompt: "A mesmerizing glowing magical forest with giant glowing mushrooms and tiny fireflies, ethereal lighting, fantasy concept art", category: "Watercolor" },
  { img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000", prompt: "Abstract fluid art, swirling organic patterns dissolving into particles, holographic colors, 3D render octane", category: "Digital Art" },
  { img: "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?auto=format&fit=crop&q=80&w=1000", prompt: "A close up portrait of a futuristic android geisha wearing traditional silk robes with glowing cybernetic implants, neon tokyo background", category: "Photography" },
  { img: "https://images.unsplash.com/photo-1549488344-c46d3db709ca?auto=format&fit=crop&q=80&w=1000", prompt: "A cozy treehouse built high in an enchanted forest covered in moss and warm glowing lantern lights, cinematic perspective", category: "Anime" },
  { img: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&q=80&w=1000", prompt: "Epic space battle between two massive alien dreadnoughts firing laser beams over a beautiful ringed planet, sci-fi wallpaper 4k", category: "3D Render" },
  { img: "https://images.unsplash.com/photo-1581822261290-991b38693d1b?auto=format&fit=crop&q=80&w=1000", prompt: "A cute fluffy baby dragon sleeping on a pile of gold coins inside a dark cavern, sun ray illuminating from top cave hole", category: "Anime" },
];

const Explore = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [filteredImages, setFilteredImages] = useState(COMMUNITY_IMAGES);
  const [selectedImage, setSelectedImage] = useState(null); // For Modal

  useEffect(() => {
    let result = COMMUNITY_IMAGES;
    if (filter !== "All") {
      result = result.filter(img => img.category === filter);
    }
    if (search.trim()) {
      result = result.filter(img => img.prompt.toLowerCase().includes(search.toLowerCase()));
    }
    setFilteredImages(result);
  }, [filter, search]);

  const handleRemix = (prompt) => {
    navigator.clipboard.writeText(prompt);
    toast.success("Prompt copied! Route to Generator to paste and remix.");
    setTimeout(() => { navigate("/result"); }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center w-full min-h-screen px-4 pb-24 pt-24"
    >
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent-violet/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero Header */}
      <div className="text-center max-w-4xl mx-auto mb-16 relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8 tracking-tighter">
          Community <span className="gradient-text">Showcase</span>
        </h1>
        
        {/* Search Bar */}
        <div className="relative group max-w-2xl mx-auto mb-10 overflow-hidden rounded-2xl bg-dark-900/50 border border-white/10 focus-within:border-accent-violet/50 transition-all shadow-inner">
          <div className="absolute left-5 top-1/2 -translate-y-1/2 text-dark-500">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <input 
            type="text" 
            placeholder="Search prompts (e.g. Cyberpunk, Forest...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent pl-14 pr-6 py-5 text-white outline-none placeholder:text-dark-500"
          />
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold transition-all border ${
                filter === cat 
                ? 'bg-white text-black border-white' 
                : 'bg-dark-900 text-dark-400 border-white/5 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry / Grid Gallery */}
      <AnimatePresence mode="popLayout">
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 max-w-[1400px] mx-auto w-full px-2"
        >
          {filteredImages.map((item, idx) => (
            <motion.div
              layout
              key={item.img}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden cursor-pointer group rounded-3xl bg-dark-800 break-inside-avoid shadow-glass ring-1 ring-white/10"
              onClick={() => setSelectedImage(item)}
            >
              <img 
                src={item.img} 
                alt="Community Art" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-accent-violet mb-2">{item.category}</span>
                <p className="text-xs font-medium text-white line-clamp-2 italic mb-4">"{item.prompt}"</p>
                <button className="py-2 text-[10px] font-black uppercase tracking-widest bg-white text-black rounded-lg">View Details</button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Image Detail Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark-900/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10 overflow-y-auto"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-6xl bg-dark-800 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_0_100px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
              onClick={e => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-dark-900/50 backdrop-blur-md flex items-center justify-center border border-white/10 hover:bg-white/10 transition-colors"
                title="Close"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>

              {/* Left: Huge Preview */}
              <div className="flex-[1.5] bg-black/50 relative group">
                <img src={selectedImage.img} className="w-full h-full object-contain" alt="Preview" />
              </div>

              {/* Right: Info & Meta */}
              <div className="flex-1 p-8 md:p-12 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/5">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-accent-violet w-fit mb-6">
                  {selectedImage.category}
                </span>
                
                <h2 className="text-3xl font-extrabold text-white mb-6 tracking-tighter">Generation Details</h2>
                
                <div className="space-y-8">
                   <div>
                      <p className="text-dark-500 text-[10px] font-bold uppercase tracking-widest mb-3">Generation Prompt</p>
                      <div className="p-5 bg-dark-900 rounded-2xl border border-white/5 relative">
                         <p className="text-white text-sm leading-relaxed italic">"{selectedImage.prompt}"</p>
                      </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-dark-900/50 rounded-2xl border border-white/5">
                         <p className="text-dark-500 text-[9px] font-bold uppercase tracking-widest mb-1">Sampler</p>
                         <p className="text-white text-sm font-semibold">Euler a</p>
                      </div>
                      <div className="p-4 bg-dark-900/50 rounded-2xl border border-white/5">
                         <p className="text-dark-500 text-[9px] font-bold uppercase tracking-widest mb-1">Steps</p>
                         <p className="text-white text-sm font-semibold">32</p>
                      </div>
                   </div>
                </div>

                <div className="mt-12 flex flex-col gap-4">
                   <button 
                      onClick={() => handleRemix(selectedImage.prompt)}
                      className="w-full py-4 text-sm font-black uppercase tracking-widest bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-2xl"
                    >
                      Remix this prompt
                   </button>
                   <button 
                      className="w-full py-4 text-sm font-black uppercase tracking-widest bg-white/5 text-white border border-white/5 rounded-2xl hover:bg-white/10"
                    >
                      Download UHD
                   </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Explore;
