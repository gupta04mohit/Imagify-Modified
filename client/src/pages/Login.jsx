// src/components/Login.jsx
import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [state, setState] = useState("Login");
  const { setShowLogin, backendUrl, setToken, setUser } = useContext(AppContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Update form values dynamically
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Handle form submission
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const { name, email, password } = formData;

    try {
      const endpoint =
        state === "Login"
          ? `${backendUrl}/api/user/login`
          : `${backendUrl}/api/user/register`;

      const payload =
        state === "Login" ? { email, password } : { name, email, password };

      const { data } = await axios.post(endpoint, payload);

      if (data.success) {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem("token", data.token);
        toast.success(`Welcome ${data.user?.name || "back"}!`);
        setShowLogin(false);
      } else {
        toast.error(data.message || "Something went wrong.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative w-[90%] max-w-md p-8 rounded-3xl shadow-glass overflow-hidden"
        style={{
          background: "rgba(26, 26, 62, 0.95)",
          backdropFilter: "blur(40px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Decorative gradient orb */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent-violet/20 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent-pink/15 rounded-full blur-[80px] pointer-events-none" />

        {/* Close Icon */}
        <button
          type="button"
          onClick={() => setShowLogin(false)}
          className="absolute flex items-center justify-center w-8 h-8 transition-all rounded-lg top-5 right-5 hover:bg-white/10 group"
        >
          <img
            src={assets.cross_icon}
            alt="Close"
            className="w-4 h-4 brightness-0 invert opacity-50 group-hover:opacity-100 transition-opacity"
          />
        </button>

        {/* Heading */}
        <h1 className="relative mb-2 text-3xl font-bold text-center text-white">
          {state === "Login" ? "Welcome Back 👋" : "Create an Account"}
        </h1>
        <p className="relative mb-8 text-sm text-center text-dark-300">
          {state === "Login"
            ? "Sign in to continue your journey."
            : "Join Imagify to start generating AI magic."}
        </p>

        {/* Name field (only for signup) */}
        <AnimatePresence>
          {state !== "Login" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 py-3 mt-3 transition-all duration-300 rounded-xl glass focus-within:border-accent-violet/40 focus-within:bg-white/5">
                <img src={assets.profile_icon} alt="Profile" width={18} className="opacity-50" />
                <input
                  name="name"
                  onChange={handleChange}
                  value={formData.name}
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full text-sm bg-transparent outline-none text-white placeholder:text-dark-400"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Email field */}
        <div className="flex items-center gap-3 px-5 py-3 mt-3 transition-all duration-300 rounded-xl glass focus-within:border-accent-violet/40 focus-within:bg-white/5">
          <img src={assets.email_icon} alt="Email" className="w-[18px] opacity-50 brightness-0 invert" />
          <input
            name="email"
            onChange={handleChange}
            value={formData.email}
            type="email"
            placeholder="Email Address"
            required
            className="w-full text-sm bg-transparent outline-none text-white placeholder:text-dark-400"
          />
        </div>

        {/* Password field */}
        <div className="flex items-center gap-3 px-5 py-3 mt-3 transition-all duration-300 rounded-xl glass focus-within:border-accent-violet/40 focus-within:bg-white/5">
          <img src={assets.lock_icon} alt="Lock" className="w-[18px] opacity-50 brightness-0 invert" />
          <input
            name="password"
            onChange={handleChange}
            value={formData.password}
            type="password"
            placeholder="Password"
            required
            minLength={6}
            className="w-full text-sm bg-transparent outline-none text-white placeholder:text-dark-400"
          />
        </div>

        {/* Forgot Password */}
        {state === "Login" && (
          <p className="my-4 text-sm transition-colors cursor-pointer text-accent-violet hover:text-accent-pink">
            Forgot password?
          </p>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="relative w-full py-3 mt-4 text-sm font-semibold text-white transition-all duration-300 overflow-hidden rounded-xl btn-gradient hover:shadow-glow-violet hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>{state === "Login" ? "Login" : "Create Account"}</span>
        </button>

        {/* Switch between Login / Signup */}
        {state === "Login" ? (
          <p className="relative mt-6 text-sm text-center text-dark-300">
            Don't have an account?{" "}
            <span
              className="font-medium transition-colors cursor-pointer text-accent-pink hover:text-accent-violet"
              onClick={() => setState("Sign Up")}
            >
              Sign up
            </span>
          </p>
        ) : (
          <p className="relative mt-6 text-sm text-center text-dark-300">
            Already have an account?{" "}
            <span
              className="font-medium transition-colors cursor-pointer text-accent-pink hover:text-accent-violet"
              onClick={() => setState("Login")}
            >
              Login
            </span>
          </p>
        )}
      </motion.form>
    </div>
  );
};

export default Login;