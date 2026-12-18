
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Ticket({ bookingReference: propBookingReference }) {
  const routeBookingReference =
    window.location.pathname.split("/").filter(Boolean).pop();

  const bookingReference =
    propBookingReference ||
    (routeBookingReference !== "ticket" ? routeBookingReference : "");

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function getTicket() {
      if (!bookingReference) {
        setMessage("Booking reference is missing.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/api/bookings/ticket/${encodeURIComponent(
            bookingReference
          )}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load ticket.");
        }

        setBooking(data.booking || data);
      } catch (error) {
        setMessage(error.message || "Unable to load your ticket.");
      } finally {
        setLoading(false);
      }
    }

    getTicket();
  }, [bookingReference]);

  if (loading) {
    return (
      <div style={styles.page}>
        <h2>Loading your ticket...</h2>
      </div>
    );
  }

  if (message || !booking) {
    return (
      <div style={styles.page}>
        <div style={styles.ticket}>
          <h2>Ticket Not Available</h2>
          <p>{message || "Booking details could not be found."}</p>
        </div>
      </div>
    );
  }

  const moviePoster = booking.moviePoster || "";

  const ticketUrl =
    booking.ticketUrl ||
    `${window.location.origin}/ticket/${encodeURIComponent(
      bookingReference
    )}`;

  // Read the correct date field from the booking.
  const ticketDate =
    booking.showDate || booking.date || "Not available";

  // Read the correct showtime field from the booking.
  const ticketTime =
    booking.showTime || booking.time || "Not available";

  // Convert seat objects into readable seat numbers.
  const seats = Array.isArray(booking.seats)
    ? booking.seats
        .map((seat) => {
          if (typeof seat === "string") return seat;
          return seat?.seatNumber || seat?.number || "";
        })
        .filter(Boolean)
        .join(", ") || "Not available"
    : booking.seats || "Not available";

  return (
    <div style={styles.page}>
      <div style={styles.ticket}>
        <div style={styles.header}>
          <h1>CINENOVA</h1>
          <p>Your Movie Ticket</p>
        </div>

        {moviePoster && (
          <img
            src={moviePoster}
            alt={booking.movieTitle || "Movie poster"}
            style={styles.poster}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        )}

        <h2 style={styles.movieTitle}>
          {booking.movieTitle || "Movie"}
        </h2>

        <div style={styles.details}>
          <div style={styles.detailRow}>
            <span>Booking Reference</span>
            <strong>{booking.bookingReference || bookingReference}</strong>
          </div>

          <div style={styles.detailRow}>
            <span>City</span>
            <strong>{booking.city || "Not available"}</strong>
          </div>

          <div style={styles.detailRow}>
            <span>Theatre</span>
            <strong>{booking.theatre || "Not available"}</strong>
          </div>

          <div style={styles.detailRow}>
            <span>Date</span>
            <strong>{ticketDate}</strong>
          </div>

          <div style={styles.detailRow}>
            <span>Show Time</span>
            <strong>{ticketTime}</strong>
          </div>

          <div style={styles.detailRow}>
            <span>Seats</span>
            <strong>{seats}</strong>
          </div>

          <div style={styles.detailRow}>
            <span>Amount Paid</span>
            <strong>
              ₹{booking.totalAmount ?? booking.amount ?? 0}
            </strong>
          </div>

          <div style={styles.detailRow}>
            <span>Payment Method</span>
            <strong>{booking.paymentMethod || "UPI"}</strong>
          </div>

          <div style={styles.detailRow}>
            <span>Booking Status</span>
            <strong style={styles.paid}>
              {booking.paymentStatus || "PAID"}
            </strong>
          </div>
        </div>

        <div style={styles.qrSection}>
          <h3>Scan Your Ticket</h3>

          <div style={styles.qrContainer}>
            <QRCodeSVG
              value={ticketUrl}
              size={240}
              level="H"
              bgColor="#000000"
              fgColor="#ffffff"
              includeMargin={true}
              imageSettings={
                moviePoster
                  ? {
                      src: moviePoster,
                      width: 64,
                      height: 64,
                      excavate: true,
                      opacity: 1,
                    }
                  : undefined
              }
              title={`${booking.movieTitle || "Movie"} Ticket QR Code`}
            />
          </div>

          <p>Show this QR code with your ticket at the theatre.</p>
        </div>

        <div style={styles.footer}>
          <p>Thank you for booking with CINENOVA!</p>
          <p>Enjoy your movie experience.</p>
        </div>

        <button
          style={styles.printButton}
          onClick={() => window.print()}
        >
          Print Ticket
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#101010",
    color: "#ffffff",
    padding: "35px 15px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    fontFamily: "Arial, sans-serif",
  },

  ticket: {
    width: "100%",
    maxWidth: "480px",
    background: "#1c1c1c",
    border: "1px solid #444",
    borderRadius: "16px",
    padding: "25px",
    textAlign: "center",
    boxSizing: "border-box",
  },

  header: {
    borderBottom: "1px dashed #666",
    paddingBottom: "15px",
    marginBottom: "20px",
  },

  poster: {
    width: "150px",
    height: "210px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "15px",
  },

  movieTitle: {
    color: "#ffcc00",
    marginBottom: "22px",
  },

  details: {
    textAlign: "left",
    borderTop: "1px solid #444",
    borderBottom: "1px solid #444",
    padding: "12px 0",
  },

  detailRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "15px",
    padding: "9px 0",
    fontSize: "14px",
  },

  paid: {
    color: "#39d98a",
  },

  qrSection: {
    marginTop: "25px",
  },

  qrContainer: {
    display: "inline-block",
    background: "#000000",
    padding: "12px",
    borderRadius: "10px",
    margin: "10px 0",
  },

  footer: {
    borderTop: "1px dashed #666",
    marginTop: "20px",
    paddingTop: "15px",
    color: "#cccccc",
    fontSize: "13px",
  },

  printButton: {
    width: "100%",
    padding: "13px",
    marginTop: "18px",
    border: "none",
    borderRadius: "8px",
    background: "#ffcc00",
    color: "#111111",
    fontWeight: "bold",
    fontSize: "15px",
    cursor: "pointer",
  },
};

export default Ticket;
