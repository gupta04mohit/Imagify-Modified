// server/config/mongodb.js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const dbURI = process.env.MONGODB_URL;

    if (!dbURI) {
      console.error(" MONGODB_URL is missing in .env file");
      process.exit(1);
    }

    await mongoose.connect(dbURI, {
      dbName: "imagify",
      // dbName: "Imagify",
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    mongoose.connection.once("connected", () => {
      console.log("✅ MongoDB Connected Successfully");
    });

    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB Connection Error:", err.message);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️ MongoDB disconnected");
    });
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;

// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     const dbURI = process.env.MONGODB_URL;

//     if (!dbURI) {
//       console.error("❌ MONGODB_URL is missing in .env file");
//       process.exit(1);
//     }

//     await mongoose.connect(dbURI, {
//       dbName: "Imagify", // ✅ Database name
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });

//     mongoose.connection.once("connected", () => {
//       console.log("✅ MongoDB Connected Successfully");
//     });

//     mongoose.connection.on("error", (err) => {
//       console.error("❌ MongoDB Connection Error:", err.message);
//     });
//   } catch (error) {
//     console.error("❌ MongoDB Connection Failed:", error.message);
//     process.exit(1);
//   }
// };

// export default connectDB;
