
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Normalize mobile numbers
const normalizeMobile = (mobile) => {
  return String(mobile || "").trim().replace(/[\s()-]/g, "");
};

// ========================================
// SIGNUP API
// ========================================

router.post("/signup", async (req, res) => {
  try {
    const { name, mobile, email, password } = req.body;

    if (!name || !mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, mobile number and password are required."
      });
    }

    const cleanName = name.trim();
    const cleanMobile = normalizeMobile(mobile);
    const cleanEmail = email ? email.trim().toLowerCase() : null;

    if (!/^\+?\d{10,15}$/.test(cleanMobile)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid mobile number."
      });
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters."
      });
    }

    // Check existing mobile number
    const existingMobile = await User.findOne({
      mobile: cleanMobile
    });

    if (existingMobile) {
      return res.status(409).json({
        success: false,
        message: "Mobile number already registered. Please login."
      });
    }

    // Check email only when supplied
    if (cleanEmail) {
      const existingEmail = await User.findOne({
        email: cleanEmail
      });

      if (existingEmail) {
        return res.status(409).json({
          success: false,
          message: "Email already registered. Please use another email."
        });
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user without email if email is empty
    const newUser = await User.create({
      name: cleanName,
      mobile: cleanMobile,
      ...(cleanEmail ? { email: cleanEmail } : {}),
      password: hashedPassword
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully!",
      userId: newUser._id
    });

  } catch (error) {
    console.error("Signup error:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Mobile number or email already registered."
      });
    }

    return res.status(500).json({
      success: false,
      message: "Signup failed. Please try again."
    });
  }
});

// ========================================
// LOGIN API - MOBILE NUMBER
// ========================================

router.post("/login", async (req, res) => {
  try {
    const { mobile, password } = req.body;

    if (!mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "Enter your mobile number and password."
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Server authentication configuration error."
      });
    }

    const cleanMobile = normalizeMobile(mobile);

    if (!/^\+?\d{10,15}$/.test(cleanMobile)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid mobile number."
      });
    }

    const user = await User.findOne({
      mobile: cleanMobile
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Mobile number or password is incorrect."
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Mobile number or password is incorrect."
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    console.log("Login successful for mobile:", user.mobile);

    return res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        mobile: user.mobile,
        email: user.email || null
      }
    });

  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Login failed. Please try again."
    });
  }
});

module.exports = router;
