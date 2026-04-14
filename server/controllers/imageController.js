// server/controllers/imageController.js
import userModel from "../models/userModel.js";
import FormData from "form-data";
import axios from "axios";


export const generateImage = async (req, res) => {
  try {
    const { prompt } = req.body;
    const userId = req.userId;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.creditBalance <= 0) {
      return res.status(402).json({
        success: false,
        message: "Insufficient credits. Please buy more to continue.",
        creditBalance: user.creditBalance,
      });
    }

    if (!process.env.CLIPDROP_API) {
      console.error("❌ Missing CLIPDROP_API key in .env file");
      return res.status(500).json({
        success: false,
        message: "Server misconfiguration: Missing ClipDrop API key",
      });
    }

    const formData = new FormData();
    formData.append("prompt", prompt);

    const response = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API.trim(),
          ...formData.getHeaders(),
        },
        responseType: "arraybuffer",
        timeout: 30000,
      }
    );

    const base64Image = Buffer.from(response.data, "binary").toString("base64");
    const resultImage = `data:image/png;base64,${base64Image}`;

    // Deduct one credit and save user
    user.creditBalance -= 1;
    await user.save();

    console.log(`✅ Image generated for user: ${user.email}`);

    return res.status(200).json({
      success: true,
      message: "Image generated successfully",
      creditBalance: user.creditBalance,
      resultImage,
    });
  } catch (error) {
    console.error("❌ Image Generation Error:", error.message);

    if (error.code === "ECONNABORTED") {
      return res.status(504).json({
        success: false,
        message: "ClipDrop API Timeout. Try again later.",
      });
    }

    if (error.response) {
      console.error("⚠️ ClipDrop API Response:", error.response.data);
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong while generating the image",
      error: error.message,
    });
  }
};

