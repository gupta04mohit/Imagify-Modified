// server/controllers/userController.js
import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import validator from "validator";
import Razorpay from "razorpay";
import crypto from "crypto";
import transactionModel from "../models/transactionModel.js";

// export const forgotPassword = async (req, res) => {
//   try {
//     const { email } = req.body;

//     if (!email)
//       return res.json({ success: false, message: "Email is required" });

//     const user = await userModel.findOne({ email });
//     if (!user)
//       return res.json({ success: false, message: "User not found" });

//     // Yahan tum Email Send kar sakte ho (NodeMailer)

//     return res.json({
//       success: true,
//       message: "Password reset link sent to email",
//     });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };



/* ---------------------- REGISTER USER ---------------------- */
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
// 1️⃣ All fields required
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Missing details" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email format" });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long",
      });
    }

    const existing = await userModel.findOne({ email });
    if (existing) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const newUser = await userModel.create({
      name,
      email,
      password: hashed,
    });

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        name: newUser.name,
        email: newUser.email,
        credits: newUser.creditBalance || 0,
      },
    });
  } catch (error) {
    console.error("❌ Register Error:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/* ---------------------- LOGIN USER ---------------------- */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    const user = await userModel.findOne({ email }).select("+password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        name: user.name,
        email: user.email,
        credits: user.creditBalance || 0,
      },
    });
  } catch (error) {
    console.error("❌ Login Error:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/* ---------------------- USER CREDITS ---------------------- */
export const userCredits = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      credits: user.creditBalance || 0,
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    console.error("❌ User Credits Error:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/* ---------------------- RAZORPAY SETUP ---------------------- */
let razorpayInstance = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  try {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID.trim(),
      key_secret: process.env.RAZORPAY_KEY_SECRET.trim(),
    });
    console.log("✅ Razorpay initialized");
  } catch (err) {
    console.warn("⚠️ Razorpay initialization failed - keys may be invalid", err.message);
    razorpayInstance = null;
  }
} else {
  console.warn("⚠️ Razorpay keys missing in .env - payment routes will use simulated orders");
}

/* ---------------------- CREATE PAYMENT ---------------------- */
export const paymentRazorpay = async (req, res) => {
  try {
    const userId = req.userId;
    const { planId } = req.body;

    const plans = {
      Basic: { credits: 25, amountPaise: 10000 },    // ₹100
      Advanced: { credits: 60, amountPaise: 20000 },
      Premium: { credits: 150, amountPaise: 50000 },
    };

    const selected = plans[planId];
    if (!selected) {
      return res.status(400).json({ success: false, message: "Invalid plan selected" });
    }

    const newTransaction = await transactionModel.create({
      userId,
      plan: planId,
      amount: selected.amountPaise / 100,
      credits: selected.credits,
      date: Date.now(),
    });

    const options = {
      amount: selected.amountPaise,
      currency: "INR",
      receipt: newTransaction._id.toString(),
    };

    if (razorpayInstance) {
      const order = await razorpayInstance.orders.create(options);
      return res.status(200).json({ success: true, order });
    }

    const fakeOrder = {
      id: `order_fake_${crypto.randomBytes(8).toString("hex")}`,
      amount: options.amount,
      currency: options.currency,
      receipt: options.receipt,
      status: "created",
    };

    return res.status(200).json({
      success: true,
      order: fakeOrder,
      simulated: true,
      message: "Simulated Razorpay order (Razorpay not configured)",
    });
  } catch (error) {
    console.error("❌ Payment Creation Error:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

/* ---------------------- VERIFY PAYMENT ---------------------- */
export const verifyRazorpay = async (req, res) => {
  try {
    if (razorpayInstance) {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({ success: false, message: "Incomplete payment data" });
      }

      const body = razorpay_order_id + "|" + razorpay_payment_id;
      const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(body)
        .digest("hex");

      if (expectedSignature !== razorpay_signature) {
        return res.status(400).json({ success: false, message: "Invalid payment signature" });
      }

      const receipt = req.body.receipt || req.body?.order?.receipt;
      const transaction = await transactionModel.findById(receipt);
      if (!transaction) {
        return res.status(404).json({ success: false, message: "Transaction not found" });
      }

      if (transaction.payment) {
        return res.status(409).json({ success: false, message: "Transaction already verified" });
      }

      const user = await userModel.findById(transaction.userId);
      if (!user) return res.status(404).json({ success: false, message: "User not found" });

      user.creditBalance += transaction.credits;
      await user.save();

      transaction.payment = true;
      await transaction.save();

      return res.status(200).json({
        success: true,
        message: "Payment verified and credits added successfully",
        newCreditBalance: user.creditBalance,
      });
    }

    // Simulated verification when Razorpay not configured
    const receipt = req.body.receipt || req.body?.order?.receipt;
    if (!receipt) {
      return res.status(400).json({
        success: false,
        message: "No receipt provided for simulated verification",
      });
    }

    const transaction = await transactionModel.findById(receipt);
    if (!transaction) {
      return res.status(404).json({ success: false, message: "Transaction not found" });
    }

    if (transaction.payment) {
      return res.status(409).json({ success: false, message: "Transaction already verified" });
    }

    const user = await userModel.findById(transaction.userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    transaction.payment = true;
    await transaction.save();

    user.creditBalance += transaction.credits;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Simulated payment verified - credits added",
      newCreditBalance: user.creditBalance,
    });
  } catch (error) {
    console.error("❌ Verify Payment Error:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};


// import userModel from "../models/userModel.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import validator from "validator";
// import Razorpay from "razorpay";
// import crypto from "crypto";
// import transactionModel from "../models/transactionModel.js";

// /* ---------------------- REGISTER USER ---------------------- */
// export const registerUser = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return res.st;atus(400).json({ success: false, message: "Missing details" });
//     }

//     if (!validator.isEmail(email)) {
//       return res.status(400).json({ success: false, message: "Invalid email format" });
//     }

//     if (password.length < 8) {
//       return res.status(400).json({
//         success: false,
//         message: "Password must be at least 8 characters long",
//       });
//     }

//     const existing = await userModel.findOne({ email });
//     if (existing) {
//       return res.status(409).json({ success: false, message: "Email already registered" });
//     }

//     const salt = await bcrypt.genSalt(10);
//     const hashed = await bcrypt.hash(password, salt);

//     const newUser = await userModel.create({
//       name,
//       email,
//       password: hashed,
//     });

//     const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
//       expiresIn: "7d",
//     });

//     return res.status(201).json({
//       success: true,
//       message: "User registered successfully",
//       token,
//       user: {
//         name: newUser.name,
//         email: newUser.email,
//         credits: newUser.creditBalance || 0,
//       },
//     });
//   } catch (error) {
//     console.error("❌ Register Error:", error.message);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /* ---------------------- LOGIN USER ---------------------- */
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({ success: false, message: "Email and password are required" });
//     }

//     const user = await userModel.findOne({ email }).select("+password");
//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ success: false, message: "Invalid credentials" });
//     }

//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
//       expiresIn: "7d",
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Login successful",
//       token,
//       user: {
//         name: user.name,
//         email: user.email,
//         credits: user.creditBalance || 0,
//       },
//     });
//   } catch (error) {
//     console.error("❌ Login Error:", error.message);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /* ---------------------- USER CREDITS ---------------------- */
// export const userCredits = async (req, res) => {
//   try {
//     const user = await userModel.findById(req.userId);
//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }

//     return res.status(200).json({
//       success: true,
//       credits: user.creditBalance || 0,
//       user: { name: user.name, email: user.email },
//     });
//   } catch (error) {
//     console.error("❌ User Credits Error:", error.message);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };


// /* ---------------------- RAZORPAY SETUP (safe conditional) ---------------------- */
// /**
//  * If real Razorpay keys are present in .env, initialize the SDK.
//  * Otherwise, set razorpayInstance = null and use a simulated order flow.
//  */
// let razorpayInstance = null;
// if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
//   try {
//     razorpayInstance = new Razorpay({
//       key_id: process.env.RAZORPAY_KEY_ID.trim(),
//       key_secret: process.env.RAZORPAY_KEY_SECRET.trim(),
//     });
//     console.log("✅ Razorpay initialized");
//   } catch (err) {
//     console.warn("⚠️ Razorpay initialization failed - keys may be invalid", err.message);
//     razorpayInstance = null;
//   }
// } else {
//   console.warn("⚠️ Razorpay keys missing in .env - payment routes will use simulated orders");
// }


// /* ---------------------- CREATE PAYMENT ---------------------- */
// /**
//  * - If Razorpay is configured, create a real order via Razorpay API.
//  * - If not configured, create a simulated order object and return it.
//  * In both cases, a Transaction document is created to record the intent.
//  */
// export const paymentRazorpay = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { planId } = req.body;

//     const plans = {
//       Basic: { credits: 25, amountPaise: 10000 },    // ₹100 => 10000 paise
//       Advanced: { credits: 60, amountPaise: 20000 },
//       Premium: { credits: 150, amountPaise: 50000 },
//     };

//     const selected = plans[planId];
//     if (!selected) {
//       return res.status(400).json({ success: false, message: "Invalid plan selected" });
//     }

//     // create transaction record (store amount in rupees for readability)
//     const newTransaction = await transactionModel.create({
//       userId,
//       plan: planId,
//       amount: selected.amountPaise / 100,
//       credits: selected.credits,
//       date: Date.now(),
//     });

//     const options = {
//       amount: selected.amountPaise,
//       currency: "INR",
//       receipt: newTransaction._id.toString(),
//     };

//     // If real Razorpay available -> create real order
//     if (razorpayInstance) {
//       const order = await razorpayInstance.orders.create(options);
//       return res.status(200).json({ success: true, order });
//     }

//     // Otherwise: simulate an order object for frontend testing
//     const fakeOrder = {
//       id: `order_fake_${crypto.randomBytes(8).toString("hex")}`,
//       amount: options.amount,
//       currency: options.currency,
//       receipt: options.receipt,
//       status: "created",
//     };

//     return res.status(200).json({
//       success: true,
//       order: fakeOrder,
//       simulated: true,
//       message: "Simulated Razorpay order (Razorpay not configured)",
//     });
//   } catch (error) {
//     console.error("❌ Payment Creation Error:", error.message);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };


// /* ---------------------- VERIFY PAYMENT ---------------------- */
// /**
//  * Verify signature if Razorpay is configured. If not configured,
//  * the endpoint will accept a simulated verification by checking
//  * transaction existence and marking it paid.
//  */
// export const verifyRazorpay = async (req, res) => {
//   try {
//     // If Razorpay configured, expect razorpay_order_id, razorpay_payment_id, razorpay_signature
//     if (razorpayInstance) {
//       const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

//       if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
//         return res.status(400).json({ success: false, message: "Incomplete payment data" });
//       }

//       const body = razorpay_order_id + "|" + razorpay_payment_id;
//       const expectedSignature = crypto
//         .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//         .update(body)
//         .digest("hex");

//       if (expectedSignature !== razorpay_signature) {
//         return res.status(400).json({ success: false, message: "Invalid payment signature" });
//       }

//       // find transaction by receipt in body (frontend should send receipt)
//       const receipt = req.body.receipt || req.body?.order?.receipt;
//       const transaction = await transactionModel.findById(receipt);
//       if (!transaction) {
//         return res.status(404).json({ success: false, message: "Transaction not found" });
//       }

//       if (transaction.payment) {
//         return res.status(409).json({ success: false, message: "Transaction already verified" });
//       }

//       const user = await userModel.findById(transaction.userId);
//       if (!user) return res.status(404).json({ success: false, message: "User not found" });

//       user.creditBalance += transaction.credits;
//       await user.save();

//       transaction.payment = true;
//       await transaction.save();

//       return res.status(200).json({
//         success: true,
//         message: "Payment verified and credits added successfully",
//         newCreditBalance: user.creditBalance,
//       });
//     }

//     // If Razorpay not configured -> accept simulated verification:
//     // Expect: { receipt: "<transactionId>" } or { order:{receipt: "<id>"} }
//     const receipt = req.body.receipt || req.body?.order?.receipt;
//     if (!receipt) {
//       return res.status(400).json({
//         success: false,
//         message: "No receipt provided for simulated verification",
//       });
//     }

//     const transaction = await transactionModel.findById(receipt);
//     if (!transaction) {
//       return res.status(404).json({ success: false, message: "Transaction not found" });
//     }

//     if (transaction.payment) {
//       return res.status(409).json({ success: false, message: "Transaction already verified" });
//     }

//     const user = await userModel.findById(transaction.userId);
//     if (!user) return res.status(404).json({ success: false, message: "User not found" });

//     // Mark as paid and add credits
//     transaction.payment = true;
//     await transaction.save();

//     user.creditBalance += transaction.credits;
//     await user.save();

//     return res.status(200).json({
//       success: true,
//       message: "Simulated payment verified - credits added",
//       newCreditBalance: user.creditBalance,
//     });
//   } catch (error) {
//     console.error("❌ Verify Payment Error:", error.message);
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

