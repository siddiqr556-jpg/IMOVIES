
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// CORS CONFIGURATION
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://imovies-woad.vercel.app",
  "https://imovies-pka5w3923-imovies9.vercel.app"
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true
  })
);

// MIDDLEWARE
app.use(express.json());

// API ROUTES
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("Welcome to IMOVIES Backend!");
});

// HEALTH CHECK
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "IMOVIES Backend is running!"
  });
});

// DATABASE CONNECTION AND SERVER START
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`IMOVIES Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Failed:", error.message);
  });
