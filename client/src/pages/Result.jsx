import React, { useContext, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

// Predefined styles
const STYLES = ["None", "Photorealistic", "Anime", "Cyberpunk", "Cinematic", "3D Render", "Watercolor", "Sketch"];

// Aspect Ratios for UI framing
const RATIOS = [
  { id: "1:1", label: "Square", class: "aspect-square" },
  { id: "16:9", label: "Landscape", class: "aspect-video" },
  { id: "9:16", label: "Portrait", class: "aspect-[9/16]" }
];

// Generation Modes
const MODES = ["Text to Image", "Image to Image", "Upscale (HD)"];

const SURPRISE_PROMPTS = [
  "A futuristic cyberpunk city with flying neon cars under heavy rain, neon glow",
  "A majestic dragon resting on top of a snowy mountain peak at sunrise",
  "A hyper-realistic portrait of an astronaut floating in colorful nebula gas",
  "A tiny magical glowing tree inside a glass jar on a wooden desk",
  "An abandoned ancient temple overgrown with lush jungle vines, god rays",
  "A cute minimalist 3D rendering of a cat reading a book while drinking coffee",
  "Steampunk owl clockwork mechanisms, intricate brass gears, glowing eyes"
];

const Result = () => {
  const [mode, setMode] = useState(MODES[0]);
  const [image, setImage] = useState(assets.sample_img_2);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("None");
  const [selectedRatio, setSelectedRatio] = useState(RATIOS[0]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  // Advanced Settings State
  const [negativePrompt, setNegativePrompt] = useState("");
  const [cfgScale, setCfgScale] = useState(7);
  const [steps, setSteps] = useState(30);
  
  // Base Image Upload State
  const [baseImage, setBaseImage] = useState(null);
  
  const [recentImages, setRecentImages] = useState([]);
  const fileInputRef = useRef(null);
  const { generateImage } = useContext(AppContext);

  // Load history on mount
  useEffect(() => {
    const saved = localStorage.getItem("recentImages");
    if (saved) {
      setRecentImages(JSON.parse(saved));
    }
  }, []);

  const saveToHistory = (imgUrl, prompt) => {
    const newItem = { url: imgUrl, prompt, date: new Date().toISOString() };
    const updatedHistory = [newItem, ...recentImages].slice(0, 10);
    setRecentImages(updatedHistory);
    localStorage.setItem("recentImages", JSON.stringify(updatedHistory));
  };

  const handleSurpriseMe = () => {
    const random = SURPRISE_PROMPTS[Math.floor(Math.random() * SURPRISE_PROMPTS.length)];
    setInput(random);
  };

  // AI Prompt Enhancer Simulation
  const handleEnhancePrompt = () => {
    if (!input.trim() || input.length < 5) {
      toast.info("Please enter a basic idea first to enhance it.");
      return;
    }
    toast.success("AI is enhancing your prompt...");
    setTimeout(() => {
      setInput(prev => `${prev}, highly detailed, cinematic lighting, 8k resolution, trending on artstation, masterpiece, intricate design, volumetric lighting, unreal engine 5 render, sharp focus`);
    }, 600);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setBaseImage(imageUrl);
      toast.success("Base image uploaded successfully!");
    }
  };

  // ✅ Handle Generate Button Click
  const onSubmitHandler = async (e) => {
    if (e) e.preventDefault();

    if (mode === "Image to Image" && !baseImage) {
      toast.error("Please upload a base image first.");
      return;
    }

    if (!input.trim()) {
      toast.error("Please enter a description!");
      return;
    }

    try {
      setLoading(true);
      
      // Combine prompt modifiers
      let finalPrompt = input.trim();
      if (selectedStyle !== "None") {
        finalPrompt += `, ${selectedStyle.toLowerCase()} style, highly detailed`;
      }
      if (negativePrompt.trim()) {
        finalPrompt += ` --no ${negativePrompt.trim()}`;
      }
      // Note: parameters like steps and cfgScale would be explicitly passed to a real backend endpoint.
      console.log(`Sending to API >> Prompt: ${finalPrompt} | CFG: ${cfgScale} | Steps: ${steps} | Mode: ${mode}`);

      const generatedImage = await generateImage(finalPrompt);

      if (generatedImage) {
        setImage(generatedImage);
        setIsImageLoaded(true);
        saveToHistory(generatedImage, finalPrompt);
        toast.success("Image generated successfully!");
      } else {
        toast.warning("Unable to generate image. Try again!");
      }
    } catch (error) {
      toast.error("Something went wrong while generating the image.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAnother = () => {
    setIsImageLoaded(false);
    setInput("");
    setNegativePrompt("");
    setBaseImage(null);
  };

  const copyPrompt = () => {
    navigator.clipboard.writeText(input);
    toast.success("Prompt copied to clipboard!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      transition={{ duration: 0.8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center min-h-[90vh] px-4 py-8 text-center"
    >
      <div className="flex flex-col items-center w-full max-w-6xl">
        
        {/* Main Grid area combining Image & Editor logically */}
        <div className="flex flex-col lg:flex-row items-stretch justify-center w-full gap-10">
          
          {/* Left panel: Image Display */}
          <div className="flex flex-col items-center flex-[1.2] w-full max-w-lg lg:max-w-none mx-auto sticky top-24 h-fit">
            <motion.div
              className={`relative group w-full ${isImageLoaded ? selectedRatio.class : 'aspect-square'} transition-all duration-500`}
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent-pink/30 via-accent-violet/30 to-accent-blue/30 rounded-[2rem] blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-700 scale-[1.03]" />

              <img
                src={image}
                alt="Generated result"
                className={`w-full h-full object-cover rounded-[2rem] shadow-[0_0_40px_rgba(0,0,0,0.5)] ring-1 ring-white/10 transition-all duration-500 ${isImageLoaded && !loading ? "opacity-100" : (loading ? "opacity-30 blur-md grayscale-[50%]" : "opacity-100")}`}
              />

              {loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-dark-900/40 backdrop-blur-md rounded-[2rem]">
                  <div className="relative flex items-center justify-center w-20 h-20">
                    <div className="absolute inset-0 border-4 border-transparent rounded-full border-t-accent-pink border-r-accent-violet animate-[spin_1s_linear_infinite]" />
                    <div className="absolute inset-2 border-4 border-transparent rounded-full border-b-accent-blue border-l-white animate-[spin_1.5s_linear_infinite_reverse]" />
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-white tracking-wide animate-pulse">Synthesizing Pixels</p>
                    <p className="text-xs text-dark-300 mt-1">Applying {steps} sampling steps...</p>
                  </div>
                  <span className="absolute bottom-0 left-0 w-full h-1.5 rounded-b-[2rem] bg-gradient-to-r from-accent-pink via-accent-violet to-accent-blue loading-bar" />
                </div>
              )}
            </motion.div>

            {/* Post-generation actions */}
            <AnimatePresence>
              {isImageLoaded && !loading && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  className="flex flex-wrap justify-between w-full gap-3 mt-8 bg-dark-800/80 p-2 rounded-2xl ring-1 ring-white/5"
                >
                  <button
                    onClick={copyPrompt}
                    type="button"
                    className="flex items-center justify-center gap-2 flex-1 px-4 py-3 font-medium transition-all duration-300 rounded-xl hover:bg-white/10 text-dark-200 hover:text-white"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                    Copy Options
                  </button>
                  <a
                    href={image}
                    download="ai-generated-image.png"
                    className="flex items-center justify-center flex-1 gap-2 px-6 py-3 font-medium text-white transition-all duration-300 overflow-hidden rounded-xl bg-white/10 hover:bg-white/20 hover:shadow-glow-violet shadow-inner border border-white/5"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 16L12 8" />
                      <path d="M9 13L12 16L15 13" />
                      <path d="M19 17V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V17" />
                    </svg>
                    Download HD
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right panel: Editor Laboratory */}
          <div className="flex flex-col items-center flex-1 w-full max-w-xl mx-auto lg:items-start lg:pt-0 text-left">
            <div className="flex items-center justify-between w-full mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">AI Workbench</h2>
                <p className="text-sm text-dark-300 mt-1">Configure your generation matrix.</p>
              </div>
            </div>
            
            <form onSubmit={onSubmitHandler} className="w-full">
              
              {/* Generation Mode Tabs */}
              <div className="flex w-full p-1 mb-8 rounded-xl bg-dark-900 border border-white/5">
                {MODES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all duration-300 ${
                      mode === m 
                      ? 'bg-dark-800 text-white shadow-md ring-1 ring-white/10' 
                      : 'text-dark-400 hover:text-dark-200'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {/* Image Upload for Image-to-Image mode */}
              <AnimatePresence>
                {mode === "Image to Image" && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: 'auto' }} 
                    exit={{ opacity: 0, height: 0 }}
                    className="w-full mb-6 overflow-hidden"
                  >
                    <label className="block mb-2 text-sm font-medium text-white">Base Source Image</label>
                    <div 
                      className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl transition-all duration-300 overflow-hidden cursor-pointer ${baseImage ? 'border-accent-violet bg-dark-800/50' : 'border-white/10 bg-dark-900/50 hover:border-white/30 hover:bg-dark-800'}`}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {baseImage ? (
                        <div className="relative w-full h-full flex items-center justify-center">
                          <img src={baseImage} alt="Base" className="absolute inset-0 object-cover w-full h-full opacity-40 blur-[2px]" />
                          <span className="relative z-10 px-4 py-2 text-xs font-semibold text-white bg-dark-900/80 backdrop-blur-md rounded-lg ring-1 ring-white/20">Change Image</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-dark-300">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                            <circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                          </svg>
                          <span className="text-xs text-dark-300">Click or Drag to Upload</span>
                        </div>
                      )}
                      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Main Text Input area */}
              <div className="w-full mb-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-semibold text-white">Prompt Description</label>
                  <div className="flex items-center gap-4">
                    <button 
                      type="button" 
                      onClick={handleEnhancePrompt}
                      className="flex items-center gap-1.5 text-xs font-medium text-accent-violet hover:text-white transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                      Enhance AI
                    </button>
                    <button 
                      type="button" 
                      onClick={handleSurpriseMe}
                      className="flex items-center gap-1 text-xs font-medium text-accent-pink hover:text-white transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
                      Random
                    </button>
                  </div>
                </div>
                
                <div className="relative group shadow-inner">
                  <textarea
                    rows={mode === "Image to Image" ? "2" : "4"}
                    placeholder="Describe exactly what you want to see. For best results, use commas to separate style attributes..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="w-full pl-4 pr-4 py-4 text-sm text-white transition-all bg-dark-900 border border-white/10 outline-none resize-none rounded-2xl focus:border-accent-violet/50 focus:bg-dark-800 placeholder:text-dark-500 shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)]"
                  />
                  <div className="absolute flex gap-1 font-mono text-[10px] text-dark-400 bottom-3 right-4 bg-transparent px-1">
                    <span className={input.length > 500 ? "text-red-400" : ""}>{input.length}</span>/500
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-8">
                {/* Aspect Ratio */}
                <div className="w-full">
                  <label className="block mb-2 text-xs font-semibold text-dark-200 uppercase tracking-wider">Aspect Ratio</label>
                  <div className="flex p-1 rounded-xl bg-dark-900 border border-white/5">
                    {RATIOS.map((ratio) => (
                      <button
                        key={ratio.id}
                        type="button"
                        onClick={() => setSelectedRatio(ratio)}
                        className={`flex-1 py-2.5 text-xs font-medium rounded-lg transition-all duration-300 ${
                          selectedRatio.id === ratio.id 
                          ? 'bg-white/10 text-white shadow-sm ring-1 ring-white/10' 
                          : 'text-dark-400 hover:text-dark-200 hover:bg-white/5'
                        }`}
                      >
                        {ratio.id}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specific Art Style */}
                <div className="w-full">
                  <label className="block mb-2 text-xs font-semibold text-dark-200 uppercase tracking-wider">Art Style Preset</label>
                  <div className="relative">
                    <select 
                      value={selectedStyle}
                      onChange={(e) => setSelectedStyle(e.target.value)}
                      className="w-full appearance-none bg-dark-900 border border-white/10 text-white text-sm rounded-xl px-4 py-2.5 outline-none focus:border-accent-violet/50 cursor-pointer"
                    >
                      {STYLES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-dark-400">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Advanced Settings Accordion */}
              <div className="w-full mb-8 bg-dark-800/30 rounded-2xl border border-white/5 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center justify-between w-full p-4 text-sm font-semibold text-white hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    Advanced Engine Parameters
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform duration-300 ${showAdvanced ? "rotate-180" : ""}`}>
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                
                <AnimatePresence>
                  {showAdvanced && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <div className="p-5 border-t border-white/5 space-y-6">
                        
                        <div>
                          <label className="flex justify-between mb-2 text-xs font-semibold text-dark-200">
                            <span>Negative Prompt (Exclude)</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. blurry, low quality, deformed, extra fingers"
                            value={negativePrompt}
                            onChange={(e) => setNegativePrompt(e.target.value)}
                            className="w-full px-4 py-2.5 text-sm text-white bg-dark-900 outline-none rounded-xl border border-white/5 focus:border-accent-pink/50 placeholder:text-dark-600 transition-colors"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                          <div>
                            <label className="flex justify-between mb-2 text-xs font-semibold text-dark-200">
                              <span>CFG Scale (Prompt Strength)</span>
                              <span className="text-accent-violet">{cfgScale}</span>
                            </label>
                            <input 
                              type="range" 
                              min="1" max="20" 
                              value={cfgScale} 
                              onChange={(e) => setCfgScale(e.target.value)}
                              className="w-full h-1 bg-dark-900 rounded-lg appearance-none cursor-pointer accent-accent-violet"
                            />
                          </div>
                          <div>
                            <label className="flex justify-between mb-2 text-xs font-semibold text-dark-200">
                              <span>Generation Steps (Quality)</span>
                              <span className="text-accent-pink">{steps}</span>
                            </label>
                            <input 
                              type="range" 
                              min="10" max="60" step="5"
                              value={steps} 
                              onChange={(e) => setSteps(e.target.value)}
                              className="w-full h-1 bg-dark-900 rounded-lg appearance-none cursor-pointer accent-accent-pink"
                            />
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                {isImageLoaded && (
                  <button
                    type="button"
                    onClick={handleGenerateAnother}
                    className="flex-1 py-4 text-sm font-semibold transition-all duration-300 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10"
                  >
                    Clear Workspace
                  </button>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className={`relative flex-[2] py-4 text-base font-bold text-white transition-all overflow-hidden rounded-2xl bg-gradient-to-r from-accent-pink via-accent-violet to-accent-blue hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:scale-[1.01] active:scale-[0.98] ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  <div className="relative z-10 flex flex-row items-center justify-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    <span>{loading ? "Processing Compute..." : (isImageLoaded ? "Generate Variation" : "Execute Generation")}</span>
                  </div>
                </button>
              </div>

            </form>
          </div>
        </div>
        
        {/* Recent Generations Gallery */}
        <AnimatePresence>
          {recentImages.length > 0 && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-6xl mt-24 text-left border-t border-white/10 pt-12 pb-10"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-white">Generation History</h3>
                  <p className="text-xs text-dark-300 mt-1">Your recent renders are temporarily saved in local storage.</p>
                </div>
                <button 
                  onClick={() => { setRecentImages([]); localStorage.removeItem('recentImages'); }}
                  className="px-5 py-2 text-xs font-semibold rounded-full border border-white/10 bg-dark-800 text-dark-200 hover:text-white hover:bg-white/5 transition-all"
                >
                  Clear History
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {recentImages.map((img, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="relative overflow-hidden cursor-pointer group rounded-2xl bg-dark-900 border border-white/10 aspect-square shadow-lg"
                    onClick={() => {
                      setImage(img.url);
                      setInput(img.prompt);
                      setIsImageLoaded(true);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    <img src={img.url} alt="Recent generation" className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-end p-3 transition-opacity opacity-0 bg-gradient-to-t from-dark-900/95 via-dark-900/40 to-transparent group-hover:opacity-100">
                      <p className="text-[10px] text-white line-clamp-3 mb-3 leading-tight font-medium drop-shadow-md">{img.prompt}</p>
                      <span className="w-full py-1.5 text-[10px] font-bold text-center text-white rounded bg-accent-violet hover:bg-accent-pink transition-colors">Reload Job</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
};

export default Result;