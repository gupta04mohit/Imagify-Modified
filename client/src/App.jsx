import React, { useContext, Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AppContext } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

import Signup from "./pages/Signup";
import OtpVerify from "./pages/OtpVerify";

const Home = lazy(() => import("./pages/Home"));
const Result = lazy(() => import("./pages/Result"));
const Explore = lazy(() => import("./pages/Explore"));
const Gallery = lazy(() => import("./pages/Gallery"));
const BuyCredit = lazy(() => import("./pages/BuyCredit"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));

const App = () => {
  const { showLogin } = useContext(AppContext);

  return (
    <div className="relative flex flex-col min-h-screen">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
        toastStyle={{
          background: "rgba(30, 41, 59, 0.95)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "#f1f5f9",
        }}
      />
      <Navbar />
      {showLogin && <Login />}

      <main className="relative z-10 flex-grow px-4 sm:px-8 md:px-12 lg:px-20 xl:px-28">
        <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
              <div className="w-12 h-12 border-2 rounded-full border-accent-violet/30 border-t-accent-violet animate-spin" />
              <p className="text-sm text-dark-300 animate-pulse">Loading...</p>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route
              path="/gallery"
              element={
                <ProtectedRoute>
                  <Gallery />
                </ProtectedRoute>
              }
            />
            <Route
              path="/result"
              element={
                <ProtectedRoute>
                  <Result />
                </ProtectedRoute>
              }
            />
            <Route
              path="/buy"
              element={
                <ProtectedRoute>
                  <BuyCredit />
                </ProtectedRoute>
              }
            />

            <Route
              path="*"
              element={
                <div className="flex flex-col items-center justify-center h-[60vh] gap-3">
                  <h1 className="font-bold text-7xl gradient-text">404</h1>
                  <p className="text-sm text-dark-300">Page Not Found</p>
                  <a href="/" className="px-6 py-2 mt-4 text-sm transition-all rounded-full glass hover:bg-white/10">
                    Go Home
                  </a>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
};

export default App;
