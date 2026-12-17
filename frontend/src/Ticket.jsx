
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const API_URL = "http://localhost:5000";

function Ticket({ bookingReference }) {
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
          `${API_URL}/api/bookings/ticket/${encodeURIComponent(bookingReference)}`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          setMessage(data.message || "Ticket not found.");
          return;
        }

        setBooking(data.booking);
      } catch (err) {
        console.error("Ticket error:", err);
        setMessage("Unable to connect to the server. Please check your backend.");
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

  if (!booking) {
    return (
      <div style={styles.page}>
        <div style={styles.ticket}>
          <h1 style={styles.logo}>IMOVIES</h1>
          <h2>Ticket Unavailable</h2>
          <p>{message}</p>
          <button style={styles.button} onClick={() => window.location.href = "/"}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const ticketUrl =
    booking.ticketUrl ||
    `${window.location.origin}/ticket/${booking.bookingReference}`;

  return (
    <div style={styles.page}>
      <div style={styles.ticket}>
        <h1 style={styles.logo}>IMOVIES</h1>

        <h3 style={styles.success}>✓ BOOKING CONFIRMED</h3>

        <h2 style={styles.movie}>{booking.movieTitle}</h2>

        <p style={styles.reference}>
          Booking Reference:
          <br />
          <b>{booking.bookingReference}</b>
        </p>

        <div style={styles.details}>
          <div>
            <span>THEATRE</span>
            <b>{booking.theatre}</b>
          </div>
          <div>
            <span>CITY</span>
            <b>{booking.city}</b>
          </div>
          <div>
            <span>DATE</span>
            <b>{booking.showDate}</b>
          </div>
          <div>
            <span>SHOW TIME</span>
            <b>{booking.showTime}</b>
          </div>
        </div>

        <div style={styles.seats}>
          <h3>Your Selected Seats</h3>

          {booking.seats.map((seat) => (
            <div key={seat.seatNumber} style={styles.seat}>
              <b>{seat.seatNumber}</b>
              <span>{seat.category}</span>
              <span>₹{seat.price}</span>
            </div>
          ))}
        </div>

        <div style={styles.total}>
          <span>Total Amount</span>
          <strong>₹{booking.totalAmount}</strong>
        </div>

        <p style={styles.payment}>
          Payment Method: {booking.paymentMethod} Demo
          <br />
          Payment Status: {booking.paymentStatus}
        </p>

        <div style={styles.qrSection}>
          <h3>Your Digital Ticket QR Code</h3>
          <QRCodeSVG value={ticketUrl} size={190} level="H" includeMargin />
          <p>Scan this QR code to view your ticket details.</p>
        </div>

        <p style={styles.note}>
          Please show this digital ticket at the theatre.
          <br />
          This is a student project demo ticket.
        </p>

        <button style={styles.button} onClick={() => window.print()}>
          Print Ticket
        </button>

        <button
          style={styles.homeButton}
          onClick={() => window.location.href = "/"}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#080808",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "25px 12px",
    fontFamily: "Arial, sans-serif",
  },
  ticket: {
    width: "600px",
    maxWidth: "100%",
    background: "#171717",
    border: "1px solid #444",
    borderRadius: "16px",
    padding: "28px",
    textAlign: "center",
  },
  logo: {
    color: "#ed101c",
    fontSize: "36px",
    letterSpacing: "6px",
  },
  success: {
    color: "#4ade80",
  },
  movie: {
    fontSize: "28px",
  },
  reference: {
    color: "#ccc",
    overflowWrap: "anywhere",
  },
  details: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
    textAlign: "left",
    background: "#242424",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "25px",
  },
  seats: {
    marginTop: "25px",
    textAlign: "left",
  },
  seat: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    padding: "12px",
    marginTop: "8px",
    background: "#242424",
    borderRadius: "7px",
  },
  total: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "25px",
    padding: "18px",
    background: "#30270c",
    borderRadius: "9px",
    color: "#ffca19",
    fontSize: "21px",
  },
  payment: {
    color: "#ccc",
    lineHeight: "1.8",
  },
  qrSection: {
    marginTop: "28px",
    padding: "22px",
    background: "white",
    color: "#111",
    borderRadius: "12px",
  },
  note: {
    color: "#aaa",
    fontSize: "13px",
    lineHeight: "1.7",
    marginTop: "25px",
  },
  button: {
    width: "100%",
    padding: "14px",
    marginTop: "15px",
    background: "#ffca19",
    color: "#111",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  homeButton: {
    width: "100%",
    padding: "13px",
    marginTop: "10px",
    background: "#333",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Ticket;
