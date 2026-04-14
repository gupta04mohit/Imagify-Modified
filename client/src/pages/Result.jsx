import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const Result = () => {
  const [image, setImage] = useState(assets.sample_img_2);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");

  const { generateImage } = useContext(AppContext);

  // ✅ Handle Generate Button Click
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!input.trim()) {
      toast.error("Please enter a description!");
      return;
    }

    try {
      setLoading(true);
      const generatedImage = await generateImage(input);

      if (generatedImage) {
        setImage(generatedImage);
        setIsImageLoaded(true);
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

  // ✅ Reset for new generation
  const handleGenerateAnother = () => {
    setIsImageLoaded(false);
    setInput("");
  };

  return (
    <motion.form
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 0.8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center justify-center min-h-[90vh] px-4 text-center"
    >
      {/* Image Display */}
      <div className="relative">
        <img
          src={image}
          alt="Generated result"
          className="max-w-sm border border-gray-300 rounded-lg shadow-lg"
        />

        {/* Progress bar */}
        {loading && (
          <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-600 to-purple-600 animate-pulse" />
        )}
      </div>

      {/* Loading text */}
      {loading && <p className="mt-3 text-gray-500 animate-pulse">Generating...</p>}

      {/* Input form */}
      {!isImageLoaded && !loading && (
        <div className="flex flex-wrap items-center w-full max-w-xl mt-10 overflow-hidden text-sm text-white rounded-full bg-neutral-700">
          <input
            type="text"
            placeholder="Describe your idea, and our AI will generate it!"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-6 py-3 text-white bg-transparent outline-none placeholder:text-gray-300"
          />
          <button
            type="submit"
            className="px-10 py-3 text-sm font-semibold text-white transition-all bg-pink-600 rounded-full hover:bg-pink-700"
          >
            Generate
          </button>
        </div>
      )}

      {/* After image is loaded */}
      {isImageLoaded && (
        <div className="flex flex-wrap justify-center gap-3 mt-10 text-sm">
          <button
            onClick={handleGenerateAnother}
            type="button"
            className="px-8 py-3 text-gray-800 transition-all bg-transparent border border-gray-600 rounded-full hover:bg-gray-100"
          >
            Generate Another
          </button>
          <a
            href={image}
            download="ai-generated-image.png"
            className="px-10 py-3 text-white transition-all rounded-full bg-gradient-to-r from-yellow-700 to-orange-600 hover:opacity-90"
          >
            Download
          </a>
        </div>
      )}
    </motion.form>
  );
};

export default Result;




// import React, { useContext, useState } from 'react'
// import { assets } from '../assets/assets'
// import { motion } from "framer-motion";
// // import { motion } from "motion/react";
// import { AppContext } from '../context/AppContext'

// const Result = () => {

//   const [image, setImage] = useState(assets.sample_img_2)
//   const [isImageLoaded, setIsImageLoaded] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [input, setInput] = useState('')

//   const {generateImage} = useContext(AppContext)
//   const onSubmitHandler = async (e) => {
//     e.preventDefault();
//     setLoading(true)

//     if (input) {
//       const image = await generateImage(input)
//       if (image) {
//         setIsImageLoaded(true)
//         setImage(image)
//       }
//     }
//     setLoading(false)
//   }
//   return (
//     <motion.form
//     initial={{opacity:0.2, y:100}}
//     transition={{duration:1}}
//     whileInView={{opacity:1, y:0}}
//     viewport={{once:true}}
//     onSubmit= {onSubmitHandler} className='flex flex-col min-h-[90vh] justify-center items-center'>
//     <div>
//       <div className='relative'>
//         <img src={image} alt="" className='max-w-sm rounded' />
//         <span className={`absolute bottom-0 left-0 h-1 bg-red-500 ${loading ? 'w-full transition-all duration-[10000ms]': 'w-0'}`} />
        
//       </div>
//       <p className={!loading ? 'hidden' : ''}>Generating.....</p>
//     </div>
// {!isImageLoaded && 
//     <div className='flex w-full max-w-xl bg-neutral-500 text-white text-sm p-0.5 mt-10 rounded-full'>
//       <input onChange={e => setInput(e.target.value)} value={input} type='text' placeholder='Describe your idea, and our AI will generate it!' className='flex-1 ml-8 bg-transparent outline-none max-sm:w-20 placeholder:color' />
//       <button type='submit' className='px-10 py-3 bg-pink-700 rounded-full sm:px-16'>Generate</button>
//     </div>
//     }
// {isImageLoaded && 
//     <div className='flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full'>
//       <p onClick={()=>{setIsImageLoaded(false)}} className='px-8 py-3 text-black bg-transparent border rounded-full cursor-pointer border-zinc-900'>Generate Another</p>
//       <a href={image} download className='px-10 py-3 bg-yellow-900 rounded-full cursor-pointer'>Download</a>
//     </div> }
     
//     </motion.form>
//   )
// }

// export default Result