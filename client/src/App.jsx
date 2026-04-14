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
const BuyCredit = lazy(() => import("./pages/BuyCredit"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const login = lazy(() => import("./pages/Login"));

const App = () => {
  const { showLogin } = useContext(AppContext);

  return (
    <div className="flex flex-col min-h-screen px-4 sm:px-10 md:px-14 lg:px-28 bg-gradient-to-b from-teal-50 to-pink-50">
      <ToastContainer position="top-right" autoClose={3000} />
      <Navbar />
      {showLogin && <Login />}

      <main className="flex-grow">
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-[70vh] text-gray-500">
              Loading...
            </div>
          }
        >
          <Routes>
            {/* <Route path="/signup" element={<Signup />} />
            <Route path="/verify" element={<OtpVerify />} />
            <Route path="/login" element={<Login />} /> */}
            <Route path="/" element={<Home />} />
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
            {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}

            <Route
              path="*"
              element={
                <div className="flex flex-col items-center justify-center h-[60vh] text-gray-600">
                  <h1 className="text-4xl font-bold">404</h1>
                  <p className="mt-2 text-sm">Page Not Found</p>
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
