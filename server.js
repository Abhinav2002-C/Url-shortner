import app from "./src/app.js";
import dotenv from "dotenv";
import pool from "./src/config/db.js";

dotenv.config();

const PORT = process.env.PORT || 5000;


const startServer = async () => {
  try {
    await pool.query("SELECT 1"); // test DB connection
    console.log("🔥 Database connected successfully");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Failed to connect to DB:", error);
    process.exit(1); // stop app if DB fails
  }
};


startServer();

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port http://localhost:${PORT}`);
// });
  