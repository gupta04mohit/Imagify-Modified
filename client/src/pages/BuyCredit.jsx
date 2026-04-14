import React, { useContext, useState } from "react";
import { assets, plans } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const BuyCredit = () => {
  const { user, backendUrl, loadCreditsData, token, setShowLogin } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Initialize Razorpay Payment
  const initpay = async (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Credits Payment",
      description: "Credits Payment",
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        try {
          const { data } = await axios.post(
            backendUrl + "/api/user/verify-razor",
            response,
            { headers: { token } }
          );
          if (data.success) {
            loadCreditsData();
            navigate("/");
            toast.success("Credits added successfully!");
          }
        } catch (error) {
          toast.error(error.response?.data?.message || error.message);
        }
      },
      theme: { color: "#2563EB" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  // ✅ Create Order & Open Razorpay
  const paymentRazorpay = async (planId) => {
    if (!user) {
      setShowLogin(true);
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.post(
        backendUrl + "/api/user/pay-razor",
        { planId },
        { headers: { token } }
      );

      if (data.success) {
        initpay(data.order);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="min-h-[80vh] text-center pt-14 mb-10"
    >
      <button className="px-10 py-2 mb-6 border border-gray-400 rounded-full">
        Our Subscription
      </button>
      <h1 className="mb-6 text-3xl font-bold text-center sm:mb-10">
        Choose Your Subscription Plan
      </h1>

      <div className="flex flex-wrap justify-center gap-6 text-left">
        {plans.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="px-8 py-12 text-gray-600 transition-all duration-500 border rounded-lg bg-pink-50 drop-shadow-sm hover:scale-105"
          >
            <img src={assets.logo_icon} alt="" width={40} />
            <p className="mt-3 mb-1 font-semibold">{item.id}</p>
            <p className="text-sm">{item.desc}</p>
            <p className="mt-6">
              <span className="text-3xl font-medium">₹{item.price}</span> /{" "}
              {item.credits} credits
            </p>
            <button
              disabled={loading}
              onClick={() => paymentRazorpay(item.id)}
              className={`w-full mt-8 text-sm rounded-full py-2.5 min-w-52 transition-all ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {loading ? "Processing..." : user ? "Purchase" : "Get Started"}
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default BuyCredit;



// // import React from 'react'
// import React, { useContext } from 'react'
// import { assets, plans } from '../assets/assets'
// import { AppContext } from '../context/AppContext'
// import { motion } from 'framer-motion'
// import { useNavigate } from 'react-router-dom'
// import { toast } from 'react-toastify'
// import axios from 'axios'

// const BuyCredit = () => {

//   const {user, backendUrl, loadCreditsData, token, setShowLogin} = useContext(AppContext)

//   const navigate = useNavigate()

//   const initpay = async(order) => {
//     const options = {
//       key: import.meta.env.VITE_RAZORPAY_KEY_ID,
//       amount: order.amount,
//       currency: order.currency,
//       name: 'Credits Payment',
//       description: 'Credits Payment',
//       order_id: order.id,
//       receipt: order.receipt,
//       handler: async(response)=>{
//         try {
//           const {data} = await axios.post(backendUrl + '/api/user/verify-razor', response, {headers: {token}})
//           if (data.success) {
//             loadCreditsData()
//             navigate('/')
//             toast.success('Credit Added')
//           }
//         } catch (error) {
//           toast.error(error.message)
//         }
//       }
//     } 
//     const rzp = new window.Razorpay(options)
//     rzp.open() 
//   }

//   const paymentRazorpay = async (planId) => {
//     try {
//       if (!user) {
//         setShowLogin(true)
//       }

//       const{data} = await axios.post(backendUrl + '/api/user/pay-razor', {planId}, {headers: {token}})

//       if (data.success) {
//         initpay(data.order)
//       }
//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   return (
//     <motion.div
//     initial={{opacity:0.2, y:100}}
//     transition={{duration:1}}
//     whileInView={{opacity:1, y:0}}
//     viewport={{once:true}}
//     className='min-h-[80vh] text-center pt-14 mb-10'>
//      <button className='px-10 py-2 mb-6 border border-gray-400 rounded-full'>Our Subscription</button> 
//      <h1 className='mb-6 text-3xl font-bold text-center sm:mb-10'>Choose the Subscription</h1>

//      <div className='flex flex-wrap justify-center gap-6 text-left'>
//       {plans.map((item, index)=>(
//         <div key={index}
//         className='px-8 py-12 text-gray-600 transition-all duration-500 border rounded-lg bg-pink-50 drop-shadow-sm hover:scale-105'>
//           <img src={assets.logo_icon} alt='' width={40} />
//           <p className='mt-3 mb-1 font-semibold'>{item.id}</p>
//           <p className='text-sm'>{item.desc}</p>
//           <p className='mt-6'><span className='text-3xl font-medium'>₹{item.price}</span> / {item.credits} credits</p>
//           <button onClick={()=>paymentRazorpay(item.id)} className='w-full bg-blue-600 text-white mt-8 text-sm rounded-full py-2.5 min-w-52'>{user ? 'Purchase' : 'Get Started'}</button>
//         </div>
//       ))}
//      </div>
//     </motion.div>
//   )
// }

// export default BuyCredit