
const express = require("express");
const crypto = require("crypto");
const Booking = require("../models/Booking");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const FRONTEND_URL =
  process.env.FRONTEND_URL || "http://localhost:5173";

// CREATE A NEW BOOKING
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      city,
      movieTitle,
      moviePoster,
      theatre,
      showDate,
      showTime,
      seats,
      paymentMethod,
    } = req.body;

    if (
      !city ||
      !movieTitle ||
      !theatre ||
      !showDate ||
      !showTime ||
      !Array.isArray(seats) ||
      seats.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all booking details.",
      });
    }

    if (seats.length > 10) {
      return res.status(400).json({
        success: false,
        message: "You can book a maximum of 10 seats.",
      });
    }

    if (paymentMethod !== "UPI") {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method.",
      });
    }

    const validCategories = {
      Recliner: 300,
      Sofa: 250,
      "First Class": 180,
      "Second Class": 120,
    };

    let totalAmount = 0;

    const validatedSeats = seats.map((seat) => {
      if (
        !seat.seatNumber ||
        !validCategories[seat.category]
      ) {
        throw new Error("Invalid seat details.");
      }

      const price = validCategories[seat.category];
      totalAmount += price;

      return {
        seatNumber: seat.seatNumber,
        category: seat.category,
        price,
      };
    });

    const bookingReference =
      "CN-" +
      crypto.randomBytes(5).toString("hex").toUpperCase();

    const ticketUrl =
      `${FRONTEND_URL}/ticket/${bookingReference}`;

    const booking = await Booking.create({
      userId: req.user._id,
      bookingReference,
      ticketUrl,
      city,
      movieTitle,
      moviePoster: moviePoster || "",
      theatre,
      showDate,
      showTime,
      seats: validatedSeats,
      totalAmount,
      paymentMethod: "UPI",
      paymentStatus: "PAID",
      paidAt: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Booking confirmed successfully.",
      booking,
    });
  } catch (error) {
    console.error("Booking creation error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to create booking.",
    });
  }
});

// GET ALL BOOKINGS FOR THE LOGGED-IN USER
router.get("/my-bookings", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({
      userId: req.user._id,
      paymentStatus: "PAID",
    })
      .select(
        "bookingReference ticketUrl city movieTitle moviePoster theatre showDate showTime seats totalAmount paymentMethod paymentStatus paidAt createdAt"
      )
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("My bookings error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch your bookings.",
    });
  }
});

// GET A DIGITAL TICKET BY BOOKING REFERENCE
router.get("/ticket/:bookingReference", async (req, res) => {
  try {
    const booking = await Booking.findOne({
      bookingReference: req.params.bookingReference,
      paymentStatus: "PAID",
    })
      .select(
        "bookingReference ticketUrl city movieTitle moviePoster theatre showDate showTime seats totalAmount paymentMethod paymentStatus paidAt createdAt"
      )
      .lean();

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    return res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error("Ticket fetch error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve ticket.",
    });
  }
});

module.exports = router;
