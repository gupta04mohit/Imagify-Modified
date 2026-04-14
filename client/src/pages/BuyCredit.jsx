import React, { useContext, useState } from "react";
import { assets, plans } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const BuyCredit = () => {
  const { user, backendUrl, loadCreditsData, token, setShowLogin } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const [billingCycle, setBillingCycle] = useState("Monthly"); // [Monthly, Yearly]
  const navigate = useNavigate();

  // ✅ Initialize Razorpay Payment
  const initpay = async (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Imagify Premium",
      description: "AI Credits Purchase",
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
            toast.success("Credits added successfully! Keep creating.");
          }
        } catch (error) {
          toast.error(error.response?.data?.message || error.message);
        }
      },
      theme: { color: "#8b5cf6" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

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

  const tierStyles = [
    {
      gradient: "from-blue-500/10 to-transparent",
      badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      btn: "from-blue-500 to-cyan-500",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 7L12 3L4 7M20 7L12 11M20 7V17L12 21M12 11L4 7M12 11V21M4 7V17L12 21"/></svg>
      )
    },
    {
      gradient: "from-violet-500/10 to-transparent",
      badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",
      btn: "from-violet-500 to-pink-500",
      popular: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
      )
    },
    {
      gradient: "from-amber-500/10 to-transparent",
      badge: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      btn: "from-amber-500 to-orange-500",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      )
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative min-h-screen py-24 flex flex-col items-center"
    >
      {/* Dynamic orbs */}
      <div className="absolute top-20 left-1/4 w-[400px] h-[400px] bg-accent-violet/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-accent-pink/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="text-center max-w-3xl mb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest font-bold text-dark-300 mb-6"
        >
          Pricing & Credits
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tighter">
          Empower your <span className="gradient-text">creativity.</span>
        </h1>
        <p className="text-dark-300 text-lg">
          Simple, transparent pricing. Buy credits once, use them whenever you need. No hidden monthly fees or catch.
        </p>

        {/* Billing Toggle Switch */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span className={`text-sm ${billingCycle === 'Monthly' ? 'text-white font-bold' : 'text-dark-500'}`}>One-time</span>
          <button 
            onClick={() => setBillingCycle(prev => prev === 'Monthly' ? 'Yearly' : 'Monthly')}
            className="w-12 h-6 rounded-full bg-dark-800 border border-white/10 relative p-1 transition-all"
          >
            <div className={`w-4 h-4 rounded-full bg-white transition-all ${billingCycle === 'Yearly' ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <span className={`text-sm ${billingCycle === 'Yearly' ? 'text-white font-bold' : 'text-dark-500'}`}>Bulk Savings <span className="text-[10px] text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded ml-1 font-black">SAVE 20%</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl px-6">
        {plans.map((item, index) => {
          const style = tierStyles[index] || tierStyles[0];
          const displayedPrice = billingCycle === 'Yearly' ? Math.floor(item.price * 0.8) : item.price;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`relative flex flex-col p-8 rounded-[2.5rem] bg-dark-900/50 backdrop-blur-xl border border-white/5 overflow-hidden group ${style.popular ? 'ring-2 ring-violet-500/50' : ''}`}
            >
              {/* Background gradient effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${style.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              {style.popular && (
                <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-violet-500 text-[10px] font-black uppercase tracking-tighter text-white">
                  Most Popular
                </div>
              )}

              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-8 border border-white/10 ${style.badge} bg-dark-800 relative z-10`}>
                {style.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{item.id}</h3>
              <p className="text-dark-400 text-sm mb-8 leading-relaxed relative z-10">Best for {item.desc.toLowerCase()}. Instant lightning-fast generation speed enabled.</p>
              
              <div className="mb-8 relative z-10">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">₹{displayedPrice}</span>
                  <span className="text-dark-500 text-sm font-medium">/ pack</span>
                </div>
                <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/50 bg-white/5 rounded-full px-3 py-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-emerald-400"><polyline points="20 6 9 17 4 12"/></svg>
                  {item.credits} Total Credits
                </div>
              </div>

              <ul className="space-y-4 mb-10 relative z-10 flex-1">
                {[
                  `${item.credits} Image Generations`,
                  "Priority GPU Queue",
                  "Commercial Usage PDF",
                  "Magic Prompt Enhancer",
                  "24/7 Priority Support"
                ].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-dark-300">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="text-emerald-500"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  paymentRazorpay(item.id);
                }}
                disabled={loading}
                className={`relative z-10 w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all duration-300 overflow-hidden shadow-2xl ${
                  style.popular 
                  ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white hover:shadow-indigo-500/20' 
                  : 'bg-white text-black hover:bg-neutral-200'
                }`}
              >
                <span className="relative z-20">
                  {loading ? "Processing..." : `Select ${item.id} Plan`}
                </span>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Comparison Badge / Trust section */}
      <div className="mt-32 w-full max-w-4xl px-4 flex flex-col items-center">
        <p className="text-xs font-bold text-dark-500 uppercase tracking-widest mb-10">Trusted payment networks</p>
        <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-6" alt="Paypal" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" className="h-8" alt="Stripe" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-8" alt="Mastercard" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-6" alt="Visa" />
        </div>
      </div>
    </motion.div>
  );
};

export default BuyCredit;