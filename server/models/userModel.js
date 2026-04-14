// server/models/userModel.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [50, "Name too long"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/.+\@.+\..+/, "Please enter a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      select: false,
    },
    creditBalance: {
      type: Number,
      default: 5,
      min: [0, "Credit balance cannot be negative"],
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);




const userModel = mongoose.models.User || mongoose.model("User", userSchema);



export default userModel;