// server/models/transactionModel.js
import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    plan: {
      type: String,
      required: true,
      enum: ["Basic", "Advanced", "Premium"],
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    credits: {
      type: Number,
      required: true,
      min: 0,
    },
    payment: {
      type: Boolean,
      default: false,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const transactionModel =
  mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema);

export default transactionModel;


// import mongoose from "mongoose";

// const transactionSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "user", // References the userModel
//       required: true,
//     },
//     plan: {
//       type: String,
//       required: true,
//       enum: ["Basic", "Advanced", "Premium"], // ✅ restrict to known plans
//     },
//     amount: {
//       type: Number,
//       required: true,
//       min: 0, // ✅ prevents invalid negative amounts
//     },
//     credits: {
//       type: Number,
//       required: true,
//       min: 0,
//     },
//     payment: {
//       type: Boolean,
//       default: false,
//     },
//     date: {
//       type: Date,
//       default: Date.now, // ✅ Auto timestamp
//     },
//   },
//   { timestamps: true } // ✅ Adds createdAt, updatedAt
// );

// // ✅ Prevent model overwrite issues in hot-reload environments
// const transactionModel =
//   mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema);

// export default transactionModel;

