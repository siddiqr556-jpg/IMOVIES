const express = require("express");
const crypto = require("crypto");

const router = express.Router();

const Booking = require("../models/Booking");
const authMiddleware = require("../middleware/authMiddleware");

const seatPrices = {
  Recliner: 300,
  Sofa: 250,
  "First Class": 180,
  "Second Class": 120,
};

// CREATE BOOKING
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      city,
      movieTitle,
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
      seats.length === 0 ||
      seats.length > 10
    ) {
      return res.status(400).json({
        success: false,
        message: "Select between 1 and 10 valid seats.",
      });
    }

    if (paymentMethod !== "UPI") {
      return res.status(400).json({
        success: false,
        message: "Only UPI demo payment is supported.",
      });
    }

    const seatNumbers = seats.map((seat) => seat.seatNumber);

    if (
      seats.some(
        (seat) =>
          !seat.seatNumber ||
          !seatPrices[seat.category]
      ) ||
      new Set(seatNumbers).size !== seatNumbers.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid or duplicate seats.",
      });
    }

    const pricedSeats = seats.map((seat) => ({
      seatNumber: seat.seatNumber,
      category: seat.category,
      price: seatPrices[seat.category],
    }));

    const totalAmount = pricedSeats.reduce(
      (total, seat) => total + seat.price,
      0
    );

    const bookingReference =
      "CN-" + crypto.randomBytes(5).toString("hex").toUpperCase();

    // Set this to your deployed frontend URL when deploying.
    const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";

    const ticketUrl =
      `${frontendUrl}/ticket/${bookingReference}`;

    const booking = await Booking.create({
      userId: req.user._id,
      bookingReference,
      ticketUrl,
      city,
      movieTitle,
      theatre,
      showDate,
      showTime,
      seats: pricedSeats,
      totalAmount,
      paymentMethod: "UPI",
      paymentStatus: "PAID",
      paidAt: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "Booking confirmed successfully!",
      booking,
    });
  } catch (error) {
    console.error("Booking error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to confirm your booking.",
    });
  }
});

// PUBLIC TICKET DETAILS
// Anyone with the unique booking URL can view the ticket.
router.get("/ticket/:bookingReference", async (req, res) => {
  try {
    const booking = await Booking.findOne({
      bookingReference: req.params.bookingReference,
      paymentStatus: "PAID",
    }).select(
      "bookingReference city movieTitle theatre showDate showTime seats totalAmount paymentMethod paymentStatus paidAt createdAt"
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found or booking is not confirmed.",
      });
    }

    return res.json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error("Ticket lookup error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve ticket.",
    });
  }
});

module.exports = router;