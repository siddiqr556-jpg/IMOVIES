import { useEffect, useState } from "react";
import "./Home.css";
import MovieDetails from "./MovieDetails";
import UpcomingMovies from "./UpcomingMovies";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const cities = ["Rajampet", "Kadapa", "Chennai", "Hyderabad"];

const moviesByCity = {
  Rajampet: [
    {
      title: "Salaar",
      theatre: "N.S.R",
      genre: "Action / Thriller",
      poster: "https://images.filmibeat.com/ph-big/2024/12/top-5-indian-films-with-record-breaking-teaser-views-in-24-hours1735534334_0.jpg",
    },
    {
      title: "Kalki 2898 AD",
      theatre: "P.Y",
      genre: "Sci-Fi / Action",
      poster: "https://m.media-amazon.com/images/M/MV5BMTM3ZGUwYTEtZTI5NS00ZmMyLTk2YmQtMWU4YjlhZTI3NjRjXkEyXkFqcGc%40._V1_.jpg",
    },
    {
      title: "Leo",
      theatre: "Sai Cinemas",
      genre: "Action / Thriller",
      poster: "https://media.senscritique.com/media/000021439997/0/leo.png",
    },
  ],

  Kadapa: [
    {
      title: "Raja Saab",
      theatre: "Ramesh Theatre",
      genre: "Comedy / Horror",
      poster: "https://images.filmibeat.com/ph-big/2025/02/from-dil-madharasi-to-kingdom-how-2025s-biggest-pan-india-films-are-redefining-indian-cinema1740139493_3.jpeg",
    },
    {
      title: "Pushpa 2",
      theatre: "Raja Theatre",
      genre: "Action / Drama",
      poster: "https://www.impawards.com/intl/india/2024/posters/pushpa_the_rule__part_two.jpg",
    },
    {
      title: "Jailer 2",
      theatre: "Apsara Theatre",
      genre: "Action / Drama",
      poster: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202604/jailer-bts-video-leaked-online--makers-of-rajinikanths-film-issue-strict-warning-175308666-1x1.jpg?VersionId=Sowu_0nDFrtlALSGu0zH1I5JZNyGH.mH",
    },
  ],

  Chennai: [
    {
      title: "Master",
      theatre: "Rohini Silver Screen",
      genre: "Action / Thriller",
      poster: "https://actorvijaysethupathi.com/uploads/film/posters/d38100d884a0202219f7f1861f1691fd.jpg",
    },
    {
      title: "Vikram",
      theatre: "PVR Cinemas",
      genre: "Action / Thriller",
      poster: "https://image.tmdb.org/t/p/original/k340hGNTfE0DYlDqXRJfMyXJtDx.jpg",
    },
    {
      title: "Avengers Dooms Day",
      theatre: "Inox Theatre",
      genre: "Superhero / Action",
      poster: "https://pbs.twimg.com/media/G82-jTzWAAAApWJ?format=jpg&name=large",
    },
    {
      title: "Mersal",
      theatre: "PVR Palazzo",
      genre: "Action / Thriller",
      poster: "https://cf-img-a-in.tosshub.com/sites/visualstory/wp/2024/09/Mersal.jpg?size=%2A%3A900",
    },
    {
      title: "Khaidi",
      theatre: "Ampa Theatre",
      genre: "Action / Thriller",
      poster: "https://static.langimg.com/photo/imgsize-105402%2Cmsid-71760206/telugu-samayam.jpg",
    },
  ],

  Hyderabad: [
    {
      title: "Peddi",
      theatre: "Brahmaramba 70mm",
      genre: "Action / Sports / Drama",
      poster: "https://www.movienewsletters.net/photos/389444r1.jpg",
    },
    {
      title: "Guntur Karam",
      theatre: "Sudarshan 35 mm",
      genre: "Action / Drama",
      poster: "https://image.tmdb.org/t/p/original/3Q2aeiTfuDkG8rscFSpMzdvw1uv.jpg",
    },
    {
      title: "OG",
      theatre: "Sandhya 70mm",
      genre: "Action / Thriller",
      poster: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f2f69b234950063.68cd3044b157e.jpg",
    },
    {
      title: "Salaar",
      theatre: "Vimal 70mm",
      genre: "Action / Thriller",
      poster: "https://images.filmibeat.com/ph-big/2024/12/top-5-indian-films-with-record-breaking-teaser-views-in-24-hours1735534334_0.jpg",
    },
    {
      title: "Pushpa 2",
      theatre: "Sandhya 35mm",
      genre: "Action / Drama",
      poster: "https://www.impawards.com/intl/india/2024/posters/pushpa_the_rule__part_two.jpg",
    },
    {
      title: "Devara",
      theatre: "Devi 70mm",
      genre: "Action / Drama",
      poster: "https://m.media-amazon.com/images/M/MV5BZWEwNmYwYTAtMmQxYS00ZTgwLWE0NmUtNGIwZDEyZmYwN2EwXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",
    },
  ],
};

const capacities = {
  "N.S.R": 300,
  "P.Y": 400,
  "Sai Cinemas": 350,
  "Apsara Theatre": 600,
  "Raja Theatre": 450,
  "Ramesh Theatre": 400,
  "Rohini Silver Screen": 350,
  "PVR Cinemas": 250,
  "Inox Theatre": 200,
  "PVR Palazzo": 200,
  "Ampa Theatre": 250,
  "Sudarshan 35 mm": 700,
  "Sandhya 70mm": 750,
  "Sandhya 35mm": 650,
  "Devi 70mm": 700,
  "Vimal 70mm": 700,
  "Brahmaramba 70mm": 680,
};

const categories = [
  { name: "Recliner", price: 300, percent: 15, color: "#a855f7" },
  { name: "Sofa", price: 250, percent: 20, color: "#e6a23c" },
  { name: "First Class", price: 180, percent: 35, color: "#2878e5" },
  { name: "Second Class", price: 120, percent: 30, color: "#22a06b" },
];

const times = ["10:00 AM", "1:30 PM", "6:00 PM", "9:30 PM"];

/* ---------------- DATE AND TIME AVAILABILITY ---------------- */

function formatDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

function timeToMinutes(time) {
  const [clock, period] = time.split(" ");
  let [hours, minutes] = clock.split(":").map(Number);

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

function getAvailableTimes(dateString, currentDate) {
  if (!dateString) return [];

  const [day, month, year] = dateString.split("/").map(Number);
  const selectedDate = new Date(year, month - 1, day);

  const today = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate()
  );

  const selectedDay = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
    selectedDate.getDate()
  );

  if (selectedDay < today) return [];
  if (selectedDay > today) return times;

  const currentMinutes =
    currentDate.getHours() * 60 + currentDate.getMinutes();

  return times.filter((time) => timeToMinutes(time) > currentMinutes);
}

function getAvailableDates(currentDate) {
  const availableDates = [];

  for (let offset = 0; offset < 10; offset++) {
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate() + offset
    );

    const formattedDate = formatDate(date);

    if (getAvailableTimes(formattedDate, currentDate).length > 0) {
      availableDates.push(formattedDate);
    }

    if (availableDates.length === 4) break;
  }

  return availableDates;
}

function getInitialBookingDate(currentDate) {
  return getAvailableDates(currentDate)[0] || "";
}

function getInitialShowTime(currentDate) {
  const firstDate = getInitialBookingDate(currentDate);
  return getAvailableTimes(firstDate, currentDate)[0] || "";
}

/* ---------------- SEAT FUNCTIONS ---------------- */

const bookedSeats = [
  "A3", "A4", "B7", "C2", "D8", "E3", "F7", "G2", "H9",
];

function getRowLabel(index) {
  let label = "";
  let number = index + 1;

  while (number > 0) {
    number--;
    label = String.fromCharCode(65 + (number % 26)) + label;
    number = Math.floor(number / 26);
  }

  return label;
}

function makeRows(capacity) {
  const totalRows = Math.ceil(capacity / 20);

  const rowCounts = categories.map((category) =>
    Math.floor((totalRows * category.percent) / 100)
  );

  let remainingRows =
    totalRows - rowCounts.reduce((total, count) => total + count, 0);

  let categoryIndex = 0;

  while (remainingRows > 0) {
    rowCounts[categoryIndex]++;
    remainingRows--;
    categoryIndex = (categoryIndex + 1) % categories.length;
  }

  const rows = [];
  let seatCount = 0;

  categories.forEach((category, index) => {
    for (let r = 0; r < rowCounts[index]; r++) {
      if (seatCount >= capacity) break;

      const rowName = getRowLabel(rows.length);
      const seats = [];

      for (let number = 1; number <= 20 && seatCount < capacity; number++) {
        seats.push({
          id: `${rowName}${number}`,
          number,
          category: category.name,
          price: category.price,
        });

        seatCount++;
      }

      rows.push({
        row: rowName,
        category: category.name,
        seats,
      });
    }
  });

  return rows;
}

async function readResponse(response) {
  const responseText = await response.text();

  try {
    return JSON.parse(responseText);
  } catch {
    throw new Error(
      `Unexpected server response. HTTP ${response.status}. Check your backend.`
    );
  }
}

function Home({ onLogout, user, onRequireAuth, onBookingConfirmed }) {
  const [city, setCity] = useState("Rajampet");
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsMovie, setDetailsMovie] = useState(null);

  const [currentTime, setCurrentTime] = useState(() => new Date());

  const [bookingDate, setBookingDate] = useState(() =>
    getInitialBookingDate(new Date())
  );

  const [showTime, setShowTime] = useState(() =>
    getInitialShowTime(new Date())
  );

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [paymentStage, setPaymentStage] = useState("selection");
  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const [showMyBookings, setShowMyBookings] = useState(false);
  const [myBookings, setMyBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [bookingsError, setBookingsError] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();

      setCurrentTime(now);

      const latestDates = getAvailableDates(now);

      if (!latestDates.length) return;

      if (!latestDates.includes(bookingDate)) {
        const nextDate = latestDates[0];
        const nextTimes = getAvailableTimes(nextDate, now);

        setBookingDate(nextDate);
        setShowTime(nextTimes[0] || "");
        setSelectedSeats([]);
        setPaymentStage("selection");
        setPaymentError("");
        return;
      }

      const latestTimes = getAvailableTimes(bookingDate, now);

      if (!latestTimes.length) {
        const nextDate = latestDates[0];
        const nextTimes = getAvailableTimes(nextDate, now);

        setBookingDate(nextDate);
        setShowTime(nextTimes[0] || "");
        setSelectedSeats([]);
        setPaymentStage("selection");
        setPaymentError("");
        return;
      }

      if (!latestTimes.includes(showTime)) {
        setShowTime(latestTimes[0]);
        setSelectedSeats([]);
        setPaymentStage("selection");
        setPaymentError(
          "The previous showtime has passed. Please select another showtime."
        );
      }
    }, 15000);

    return () => clearInterval(timer);
  }, [bookingDate, showTime]);

  const dates = getAvailableDates(currentTime);
  const availableTimes = getAvailableTimes(bookingDate, currentTime);

  useEffect(() => {
    const handleUserLoggedIn = () => {
      const token = localStorage.getItem("imoviesToken");

      if (token && selectedSeats.length > 0 && selectedMovie) {
        setPaymentError("");
        setPaymentStage("payment");
      }
    };

    window.addEventListener("userLoggedIn", handleUserLoggedIn);

    return () => {
      window.removeEventListener("userLoggedIn", handleUserLoggedIn);
    };
  }, [selectedSeats, selectedMovie]);

  const movies = moviesByCity[city] || [];

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const capacity = selectedMovie
    ? capacities[selectedMovie.theatre] || 300
    : 300;

  const rows = makeRows(capacity);
  const allSeats = rows.flatMap((row) => row.seats);

  const selectedDetails = selectedSeats
    .map((id) => allSeats.find((seat) => seat.id === id))
    .filter(Boolean);

  const totalPrice = selectedDetails.reduce(
    (total, seat) => total + seat.price,
    0
  );

  const categoryCounts = categories.map((category) => ({
    ...category,
    count: allSeats.filter((seat) => seat.category === category.name).length,
  }));

  const middleRow = rows[Math.floor(rows.length / 2)]?.row;

  const bestSeats = middleRow
    ? [`${middleRow}10`, `${middleRow}11`]
    : [];

  const getAuthHeaders = () => {
    const token = localStorage.getItem("imoviesToken");

    if (!token) {
      throw new Error("Your login session is missing. Please log in again.");
    }

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  const fetchMyBookings = async () => {
    setBookingsLoading(true);
    setBookingsError("");

    try {
      const response = await fetch(
        `${API_URL}/api/bookings/my-bookings`,
        {
          method: "GET",
          headers: getAuthHeaders(),
        }
      );

      const result = await readResponse(response);

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load your bookings.");
      }

      setMyBookings(result.bookings || []);
    } catch (error) {
      console.error("My bookings error:", error);
      setBookingsError(error.message || "Unable to load your bookings.");
    } finally {
      setBookingsLoading(false);
    }
  };

  const openMyBookings = () => {
    if (!localStorage.getItem("imoviesToken")) {
      if (typeof onRequireAuth === "function") {
        onRequireAuth();
      } else {
        setBookingsError("Please log in to view your bookings.");
      }
      return;
    }

    setShowMyBookings(true);
    setSelectedMovie(null);
    setDetailsMovie(null);
    fetchMyBookings();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeMyBookings = () => {
    setShowMyBookings(false);
    setBookingsError("");
  };

  const openMovieDetails = (movie) => {
    setDetailsMovie(movie);
    setShowMyBookings(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeMovieDetails = () => {
    setDetailsMovie(null);
  };

  const openBooking = (movie) => {
    const now = new Date();
    const latestDate = getInitialBookingDate(now);
    const latestTime = getInitialShowTime(now);

    setDetailsMovie(null);
    setShowMyBookings(false);
    setSelectedMovie(movie);
    setSelectedSeats([]);
    setBookingDate(latestDate);
    setShowTime(latestTime);
    setPaymentStage("selection");
    setPaymentSuccess(null);
    setPaymentError("");
  };

  const closeBooking = () => {
    if (isPaying) return;

    setSelectedMovie(null);
    setSelectedSeats([]);
    setPaymentStage("selection");
    setPaymentSuccess(null);
    setPaymentError("");
  };

  const handleDateSelection = (date) => {
    const latestTimes = getAvailableTimes(date, new Date());

    if (!latestTimes.length) return;

    setBookingDate(date);
    setShowTime(latestTimes[0]);
    setSelectedSeats([]);
    setPaymentStage("selection");
    setPaymentError("");
  };

  const toggleSeat = (seat) => {
    if (
      bookedSeats.includes(seat.id) ||
      isPaying ||
      paymentStage !== "selection"
    ) {
      return;
    }

    setSelectedSeats((previous) => {
      if (previous.includes(seat.id)) {
        return previous.filter((id) => id !== seat.id);
      }

      if (previous.length >= 10) {
        alert("You can select a maximum of 10 seats.");
        return previous;
      }

      return [...previous, seat.id];
    });
  };

  const selectBestSeats = () => {
    if (isPaying || paymentStage !== "selection") return;

    setSelectedSeats(
      bestSeats.filter((id) => !bookedSeats.includes(id))
    );
  };

  const continueToPayment = () => {
    const latestTimes = getAvailableTimes(bookingDate, new Date());

    if (!latestTimes.includes(showTime)) {
      setPaymentError(
        "This showtime is no longer available. Please select another future showtime."
      );
      setCurrentTime(new Date());
      return;
    }

    if (!selectedSeats.length) {
      alert("Please select your seats first.");
      return;
    }

    const token = localStorage.getItem("imoviesToken");

    if (token) {
      setPaymentError("");
      setPaymentStage("payment");
      return;
    }

    if (typeof onRequireAuth === "function") {
      setPaymentError("");
      onRequireAuth();
    } else {
      setPaymentError(
        "Authentication screen could not be opened. Please check App.jsx."
      );
    }
  };

  const payUsingUpiDemo = async () => {
    const latestTimes = getAvailableTimes(bookingDate, new Date());

    if (!latestTimes.includes(showTime)) {
      setPaymentError(
        "This showtime has passed. Please select another available showtime."
      );
      setCurrentTime(new Date());
      setPaymentStage("selection");
      setSelectedSeats([]);
      return;
    }

    if (!selectedMovie || selectedDetails.length === 0) {
      setPaymentError("Please select your movie and seats again.");
      return;
    }

    setIsPaying(true);
    setPaymentError("");

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          city,
          movieTitle: selectedMovie.title,
          moviePoster: selectedMovie.poster,
          theatre: selectedMovie.theatre,
          showDate: bookingDate,
          showTime,
          paymentMethod: "UPI",
          seats: selectedDetails.map((seat) => ({
            seatNumber: seat.id,
            category: seat.category,
          })),
        }),
      });

      const result = await readResponse(response);

      if (!response.ok || !result.success || !result.booking) {
        throw new Error(
          result.message || "Unable to confirm your booking."
        );
      }

      setPaymentSuccess(result.booking);
      setPaymentStage("success");

      if (typeof onBookingConfirmed === "function") {
        onBookingConfirmed(result.booking);
      } else {
        setPaymentError(
          "Booking saved, but ticket navigation is unavailable. Check App.jsx."
        );
      }
    } catch (error) {
      console.error("UPI demo booking error:", error);
      setPaymentError(error.message || "Unable to complete booking.");
    } finally {
      setIsPaying(false);
    }
  };

  if (detailsMovie) {
    return (
      <MovieDetails
        movie={detailsMovie}
        details={null}
        onClose={closeMovieDetails}
        onBookTickets={() => openBooking(detailsMovie)}
      />
    );
  }

  return (
    <div className="home-page">
      <nav className="navbar">
        <h1 className="logo">IMOVIES</h1>

        <div className="nav-links">
          <a href="#home" onClick={closeMyBookings}>Home</a>
          <a href="#movies" onClick={closeMyBookings}>Movies</a>
          <a href="#upcoming-movies" onClick={closeMyBookings}>Upcoming</a>
        </div>

        <div className="city-selector">
          <span>📍</span>

          <select
            value={city}
            onChange={(event) => {
              setCity(event.target.value);
              setSearch("");
              setShowMyBookings(false);
              setDetailsMovie(null);
            }}
          >
            {cities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="profile-area">
          {user ? (
            <>
              <span>Welcome, {user.name}</span>

              <button className="profile-btn" onClick={openMyBookings}>
                My Bookings
              </button>

              <button className="profile-btn" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <span>Welcome, Movie Lover!</span>
          )}
        </div>
      </nav>

      {showMyBookings && (
        <section
          style={{
            padding: "35px 5%",
            minHeight: "60vh",
            background: "#101010",
            color: "white",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
              marginBottom: "25px",
            }}
          >
            <div>
              <h2 style={{ fontSize: "30px", marginBottom: "8px" }}>
                My Bookings
              </h2>
              <p style={{ color: "#aaa" }}>
                Your saved movie tickets and booking history.
              </p>
            </div>

            <button
              onClick={closeMyBookings}
              style={{
                padding: "11px 20px",
                background: "#ed101c",
                color: "white",
                border: "none",
                borderRadius: "7px",
                cursor: "pointer",
              }}
            >
              Back to Movies
            </button>
          </div>

          {bookingsLoading && (
            <p style={{ color: "#ddd" }}>Loading your bookings...</p>
          )}

          {bookingsError && (
            <div
              style={{
                padding: "15px",
                color: "#ff7777",
                background: "#321818",
                borderRadius: "8px",
                marginBottom: "20px",
              }}
            >
              {bookingsError}
              <button
                onClick={fetchMyBookings}
                style={{
                  display: "block",
                  marginTop: "12px",
                  padding: "8px 15px",
                  cursor: "pointer",
                }}
              >
                Try Again
              </button>
            </div>
          )}

          {!bookingsLoading && !bookingsError && myBookings.length === 0 && (
            <div
              style={{
                padding: "35px",
                textAlign: "center",
                background: "#1b1b1b",
                borderRadius: "12px",
              }}
            >
              <h3>No bookings yet!</h3>
              <p style={{ color: "#aaa" }}>
                Your confirmed movie tickets will appear here.
              </p>
            </div>
          )}

          {!bookingsLoading && myBookings.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "22px",
              }}
            >
              {myBookings.map((booking) => (
                <div
                  key={booking.bookingReference}
                  style={{
                    background: "#202020",
                    border: "1px solid #393939",
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  {booking.moviePoster ? (
                    <img
                      src={booking.moviePoster}
                      alt={booking.movieTitle}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src =
                          "https://placehold.co/500x300/171717/FFFFFF?text=Movie+Poster";
                      }}
                      style={{
                        width: "100%",
                        height: "230px",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        height: "120px",
                        display: "grid",
                        placeItems: "center",
                        background: "#303030",
                        fontSize: "22px",
                        fontWeight: "bold",
                      }}
                    >
                      {booking.movieTitle}
                    </div>
                  )}

                  <div style={{ padding: "18px" }}>
                    <h3 style={{ margin: "0 0 12px" }}>
                      {booking.movieTitle}
                    </h3>

                    <p style={{ color: "#ccc", margin: "7px 0" }}>
                      📍 {booking.theatre}, {booking.city}
                    </p>

                    <p style={{ color: "#ccc", margin: "7px 0" }}>
                      📅 {booking.showDate}
                    </p>

                    <p style={{ color: "#ccc", margin: "7px 0" }}>
                      🕒 {booking.showTime}
                    </p>

                    <p style={{ color: "#ccc", margin: "7px 0" }}>
                      Seats:{" "}
                      {booking.seats
                        .map((seat) => seat.seatNumber)
                        .join(", ")}
                    </p>

                    <p style={{ color: "#ffca19", fontWeight: "bold" }}>
                      Total: ₹{booking.totalAmount}
                    </p>

                    <p style={{ color: "#4ade80", fontSize: "13px" }}>
                      ✓ {booking.paymentStatus}
                    </p>

                    <p
                      style={{
                        color: "#aaa",
                        fontSize: "12px",
                        overflowWrap: "anywhere",
                      }}
                    >
                      Reference: {booking.bookingReference}
                    </p>

                    <button
                      onClick={() => {
                        window.location.href =
                          `/ticket/${encodeURIComponent(
                            booking.bookingReference
                          )}`;
                      }}
                      style={{
                        width: "100%",
                        padding: "12px",
                        marginTop: "10px",
                        background: "#ed101c",
                        color: "white",
                        border: "none",
                        borderRadius: "7px",
                        fontWeight: "bold",
                        cursor: "pointer",
                      }}
                    >
                      View Digital Ticket & QR
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {!showMyBookings && (
        <>
          <section className="hero-section" id="home">
            <div className="hero-content">
              <p className="winter-greeting">
                ❄ WINTER WONDERLAND · MERRY CHRISTMAS & HAPPY NEW YEAR ❄
              </p>

              <p className="hero-eyebrow">
                YOUR CINEMA EXPERIENCE STARTS HERE
              </p>

              <h2>
                Discover Movies.
                <br />
                Book Your Experience.
              </h2>

              <p className="hero-description">
                Explore movies, find your favourite theatre and book your tickets.
              </p>

              <a href="#movies" className="explore-btn">
                Explore Movies
              </a>
            </div>

            <div className="hero-art">
              {movies.slice(0, 3).map((movie, index) => (
                <div
                  className={`hero-poster poster-${index + 1}`}
                  key={movie.title}
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        "https://placehold.co/500x750/171717/FFFFFF?text=Poster+Unavailable";
                    }}
                  />
                  <span>{movie.title}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="movies-section" id="movies">
            <div className="section-heading">
              <h2>Now Showing</h2>
              <span>
                {movies.length} movies in {city}
              </span>
            </div>

            <input
              className="movie-search"
              placeholder="Search movies..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <div className="movie-card" key={movie.title}>
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        "https://placehold.co/500x750/171717/FFFFFF?text=Poster+Unavailable";
                    }}
                  />

                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie.genre}</p>
                    <p>📍 {movie.theatre}</p>

                    <button
                      type="button"
                      onClick={() => openMovieDetails(movie)}
                    >
                      View Details
                    </button>

                    <button onClick={() => openBooking(movie)}>
                      Book Tickets
                    </button>
                  </div>
                </div>
              ))}

              {filteredMovies.length === 0 && <p>No movies found.</p>}
            </div>
          </section>

          <UpcomingMovies />
        </>
      )}

      {selectedMovie && (
        <div className="booking-overlay" onClick={closeBooking}>
          <div
            className="booking-window"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="booking-heading">
              <div className="booking-movie-info">
                <img
                  className="booking-movie-poster"
                  src={selectedMovie.poster}
                  alt={`${selectedMovie.title} poster`}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src =
                      "https://placehold.co/300x450/171717/FFFFFF?text=Poster+Unavailable";
                  }}
                />

                <div className="booking-movie-text">
                  <h2>Book Your Tickets</h2>

                  <p>
                    {selectedMovie.title} · {city} · {selectedMovie.theatre}
                  </p>

                  <small>
                    {capacity} seats in this sample auditorium
                  </small>

                  <span className="booking-genre">
                    {selectedMovie.genre}
                  </span>
                </div>
              </div>

              <button onClick={closeBooking} disabled={isPaying}>
                ✕ Close
              </button>
            </div>

            <h3>Select Date</h3>

            <div className="booking-options">
              {dates.map((date) => (
                <button
                  key={date}
                  className={bookingDate === date ? "active" : ""}
                  disabled={isPaying || paymentStage !== "selection"}
                  onClick={() => handleDateSelection(date)}
                >
                  {date}
                </button>
              ))}
            </div>

            <h3>Select Show Time</h3>

            <div className="booking-options">
              {availableTimes.map((time) => (
                <button
                  key={time}
                  className={showTime === time ? "active" : ""}
                  disabled={isPaying || paymentStage !== "selection"}
                  onClick={() => {
                    setShowTime(time);
                    setSelectedSeats([]);
                    setPaymentError("");
                  }}
                >
                  {time}
                </button>
              ))}

              {availableTimes.length === 0 && (
                <p>No shows are currently available for this date.</p>
              )}
            </div>

            <h3>Seat Categories & Prices</h3>

            <div className="category-cards">
              {categoryCounts.map((category) => (
                <div
                  key={category.name}
                  style={{ borderTop: `4px solid ${category.color}` }}
                >
                  <b>{category.name}</b>
                  <strong>₹{category.price}</strong>
                  <small>{category.count} seats</small>
                </div>
              ))}
            </div>

            <div className="screen-label">SCREEN</div>

            <div className="seat-legend">
              <span>🟩 Available</span>
              <span>🟥 Booked</span>
              <span>🟦 Selected</span>
              <span>🟨 Best view</span>
            </div>

            <div className="seat-map">
              {categories.map((category) => {
                const categoryRows = rows.filter(
                  (row) => row.category === category.name
                );

                if (!categoryRows.length) return null;

                return (
                  <div className="seat-category" key={category.name}>
                    <h3 style={{ color: category.color }}>
                      {category.name} · ₹{category.price}
                    </h3>

                    {categoryRows.map((row) => (
                      <div className="seat-row" key={row.row}>
                        <b>{row.row}</b>

                        {row.seats.map((seat) => {
                          const booked = bookedSeats.includes(seat.id);
                          const selected = selectedSeats.includes(seat.id);
                          const best = bestSeats.includes(seat.id);

                          let seatColor = category.color;

                          if (booked) seatColor = "#d93636";
                          else if (selected) seatColor = "#2878e5";
                          else if (best) seatColor = "#d6a900";

                          return (
                            <button
                              key={seat.id}
                              disabled={
                                booked ||
                                isPaying ||
                                paymentStage !== "selection"
                              }
                              title={`${seat.id} · ${category.name} · ₹${category.price}`}
                              className={`seat-button ${
                                booked ? "booked" : ""
                              } ${selected ? "selected" : ""} ${
                                best ? "best-seat" : ""
                              }`}
                              style={{ background: seatColor }}
                              onClick={() => toggleSeat(seat)}
                            >
                              {seat.number}
                            </button>
                          );
                        })}

                        <b>{row.row}</b>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>

            <div className="best-seat-box">
              <div>
                <b>⭐ Best viewing seats</b>
                <p>
                  Recommended centre seats: {bestSeats.join(", ")}
                </p>
              </div>

              <button
                onClick={selectBestSeats}
                disabled={isPaying || paymentStage !== "selection"}
              >
                Select Best Seats
              </button>
            </div>

            <div className="booking-summary">
              <h3>Booking Summary</h3>

              <p>Movie: {selectedMovie.title}</p>
              <p>Theatre: {selectedMovie.theatre}</p>
              <p>City: {city}</p>
              <p>
                Date: {bookingDate} · {showTime}
              </p>

              <p>
                Seats:{" "}
                {paymentSuccess
                  ? paymentSuccess.seats
                      .map((seat) => seat.seatNumber)
                      .join(", ")
                  : selectedSeats.join(", ") || "None selected"}
              </p>

              {categories.map((category) => {
                const count = selectedDetails.filter(
                  (seat) => seat.category === category.name
                ).length;

                if (!count) return null;

                return (
                  <p key={category.name}>
                    {category.name}: {count} × ₹{category.price} = ₹
                    {count * category.price}
                  </p>
                );
              })}

              <h2>
                Total: ₹{paymentSuccess?.totalAmount ?? totalPrice}
              </h2>

              {paymentError && (
                <div
                  style={{
                    color: "#ff5555",
                    padding: "12px",
                    marginTop: "12px",
                    border: "1px solid #ff5555",
                    borderRadius: "8px",
                  }}
                >
                  <b>Booking / Payment error:</b> {paymentError}
                </div>
              )}

              {paymentStage === "selection" && (
                <>
                  <button
                    className="confirm-booking"
                    onClick={continueToPayment}
                    disabled={
                      !selectedSeats.length ||
                      isPaying ||
                      !availableTimes.includes(showTime)
                    }
                  >
                    Confirm Tickets · ₹{totalPrice}
                  </button>

                  <small>
                    Select your seats and click Confirm Tickets to continue.
                  </small>
                </>
              )}

              {paymentStage === "payment" && (
                <div
                  style={{
                    marginTop: "20px",
                    padding: "20px",
                    border: "1px solid #555",
                    borderRadius: "12px",
                  }}
                >
                  <h2>UPI Demo Payment</h2>

                  <p>Movie: {selectedMovie.title}</p>
                  <p>Seats: {selectedSeats.join(", ")}</p>
                  <p>Amount to pay: ₹{totalPrice}</p>

                  <div
                    style={{
                      padding: "18px",
                      margin: "15px 0",
                      borderRadius: "10px",
                      background: "#173d2b",
                      textAlign: "center",
                    }}
                  >
                    <h2>📱 UPI</h2>
                    <p>Demo UPI Payment</p>
                    <p>No UPI app or bank connection is required.</p>
                    <b>₹{totalPrice}</b>
                  </div>

                  <p style={{ color: "#aaa", fontSize: "13px" }}>
                    This is a college project simulation. No UPI
                    transaction takes place and no money is charged.
                  </p>

                  <button
                    className="confirm-booking"
                    onClick={payUsingUpiDemo}
                    disabled={isPaying || !availableTimes.includes(showTime)}
                  >
                    {isPaying
                      ? "Processing Demo Payment..."
                      : `Pay ₹${totalPrice} Using UPI Demo`}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPaymentStage("selection");
                      setPaymentError("");
                    }}
                    disabled={isPaying}
                    style={{ marginTop: "10px", padding: "10px" }}
                  >
                    Back to Seat Selection
                  </button>
                </div>
              )}

              {paymentStage === "success" && paymentSuccess && (
                <div
                  style={{
                    background: "#123c2b",
                    border: "1px solid #22c55e",
                    borderRadius: "12px",
                    padding: "18px",
                    marginTop: "18px",
                    color: "white",
                  }}
                >
                  <h2 style={{ color: "#4ade80" }}>
                    ✓ Booking Confirmed!
                  </h2>

                  <p>Your UPI demo payment was successful.</p>

                  <p>
                    Booking Reference: {paymentSuccess.bookingReference}
                  </p>

                  <p>Movie: {paymentSuccess.movieTitle}</p>
                  <p>Theatre: {paymentSuccess.theatre}</p>
                  <p>City: {paymentSuccess.city}</p>
                  <p>Date: {paymentSuccess.showDate}</p>
                  <p>Show: {paymentSuccess.showTime}</p>

                  <p>
                    Seats:{" "}
                    {paymentSuccess.seats
                      .map((seat) => seat.seatNumber)
                      .join(", ")}
                  </p>

                  <p>Payment Method: UPI Demo</p>
                  <p>Amount: ₹{paymentSuccess.totalAmount}</p>
                  <p>Payment Status: {paymentSuccess.paymentStatus}</p>

                  <small>
                    No real money was transferred. This is a demo confirmation.
                  </small>

                  <button
                    className="confirm-booking"
                    onClick={closeBooking}
                    style={{ marginTop: "15px" }}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;