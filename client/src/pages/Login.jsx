// src/components/Login.jsx
import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [state, setState] = useState("Login");
  const { setShowLogin, backendUrl, setToken, setUser } = useContext(AppContext);

//   if (user.isVerified !== true) {
//   return res.status(403).json({
//     success: false,
//     message: "Email not verified. Please verify via OTP.",
//   });
// }


  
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
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0.2, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-[90%] max-w-md p-8 bg-white rounded-2xl shadow-lg text-slate-600"
      >
        {/* Close Icon */}
        <img
          onClick={() => setShowLogin(false)}
          src={assets.cross_icon}
          alt="Close"
          className="absolute w-5 h-5 cursor-pointer top-5 right-5 hover:scale-110"
        />

        {/* Heading */}
        <h1 className="mb-2 text-3xl font-semibold text-center text-neutral-700">
          {state === "Login" ? "Welcome Back 👋" : "Create an Account"}
        </h1>
        <p className="mb-6 text-sm text-center text-gray-500">
          {state === "Login"
            ? "Sign in to continue your journey."
            : "Join Imagify to start generating AI magic."}
        </p>

        {/* Name field (only for signup) */}
        {state !== "Login" && (
          <div className="flex items-center gap-2 px-5 py-2 mt-4 border rounded-full">
            <img src={assets.profile_icon} alt="Profile" width={20} />
            <input
              name="name"
              onChange={handleChange}
              value={formData.name}
              type="text"
              placeholder="Full Name"
              required
              className="w-full text-sm bg-transparent outline-none"
            />
          </div>
        )}

        {/* Email field */}
        <div className="flex items-center gap-2 px-5 py-2 mt-4 border rounded-full">
          <img src={assets.email_icon} alt="Email" />
          <input
            name="email"
            onChange={handleChange}
            value={formData.email}
            type="email"
            placeholder="Email Address"
            required
            className="w-full text-sm bg-transparent outline-none"
          />
        </div>

        {/* Password field */}
        <div className="flex items-center gap-2 px-5 py-2 mt-4 border rounded-full">
          <img src={assets.lock_icon} alt="Lock" />
          <input
            name="password"
            onChange={handleChange}
            value={formData.password}
            type="password"
            placeholder="Password"
            required
            minLength={6}
            className="w-full text-sm bg-transparent outline-none"
          />
        </div>

        {/* Forgot Password */}
        {state === "Login" && (
          <p className="my-4 text-sm text-blue-600 cursor-pointer hover:underline">
            Forgot password?
          </p>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full py-2 mt-2 text-white transition-all bg-blue-600 rounded-full hover:bg-blue-700"
        >
          {state === "Login" ? "Login" : "Create Account"}
        </button>

        {/* Switch between Login / Signup */}
        {state === "Login" ? (
          <p className="mt-5 text-sm text-center">
            Don’t have an account?{" "}
            <span
              className="text-yellow-600 cursor-pointer hover:underline"
              onClick={() => setState("Sign Up")}
            >
              Sign up
            </span>
          </p>
        ) : (
          <p className="mt-5 text-sm text-center">
            Already have an account?{" "}
            <span
              className="text-yellow-600 cursor-pointer hover:underline"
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




// import { useState } from "react";
// import api from "../api/axios";

// export default function Login() {
//   const [form, setForm] = useState({ email: "", password: "" });

//   const submit = async (e) => {
//     e.preventDefault();
//     const res = await api.post("/auth/login", form);
//     localStorage.setItem("token", res.data.token);
//     alert("Login successful");
//   };

//   return (
//     <form onSubmit={submit}>
//       <h2>Login</h2>
//       <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})} />
//       <input type="password" placeholder="Password" onChange={e=>setForm({...form,password:e.target.value})} />
//       <button type="submit" className="px-4 py-2 text-white bg-blue-600 rounded"  >Login</button>
//     </form>
//   );
// }