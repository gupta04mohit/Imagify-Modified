// server/routes/imageRoutes.js
import express from "express";
import { generateImage } from "../controllers/imageController.js";
import authUser from "../middlewares/auth.js";

const router = express.Router();

router.post("/generate-image", authUser, generateImage);

export default router;


// import express from "express";
// import { generateImage } from "../controllers/imageController.js";
// import authUser from "../middlewares/auth.js"; // ✅ Default import — no curly braces

// const router = express.Router();

// // 🖼️ Protected route for generating AI images
// router.post("/generate-image", authUser, generateImage);

// export default router;

