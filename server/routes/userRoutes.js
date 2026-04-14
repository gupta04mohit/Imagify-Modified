// server/routes/userRoutes.js
import express from "express";
import {
  registerUser,
  loginUser,
  userCredits,
  paymentRazorpay,
  verifyRazorpay,
} from "../controllers/userController.js";
import authUser from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/credits", authUser, userCredits);

// Payment
router.post("/pay-razor", authUser, paymentRazorpay);
router.post("/verify-razor", verifyRazorpay);

export default router;



// import express from "express";
// import {
//   registerUser,
//   loginUser,
//   userCredits,
//   paymentRazorpay,
//   verifyRazorpay,
// } from "../controllers/userController.js";
// import authUser from "../middlewares/auth.js"; // ✅ Correct import (default export)

// const router = express.Router();

// // 🔹 Authentication & User routes
// router.post("/register", registerUser);
// router.post("/login", loginUser);
// router.get("/credits", authUser, userCredits);

// // 🔹 Razorpay routes
// router.post("/pay-razor", authUser, paymentRazorpay);
// router.post("/verify-razor", verifyRazorpay);

// export default router;

