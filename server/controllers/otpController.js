export const sendOtp = async (req, res) => {
  res.json({ success: true, message: "OTP sent (mock)" });
};


// export const verifyOtp = async (req, res) => {
//   const { email, otp } = req.body;

//   const record = await Otp.findOne({ email, otp });
//   if (!record)
//     return res.json({ success: false, message: "Invalid OTP" });

//   await userModel.findOneAndUpdate(
//     { email },
//     { isVerified: true }
//   );

//   await Otp.deleteMany({ email });

//   res.json({ success: true, message: "Email verified successfully" });
// };
