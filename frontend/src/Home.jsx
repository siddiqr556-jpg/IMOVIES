
import { useEffect, useState } from "react";
import "./Home.css";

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
      poster: "https://m.media-amazon.com/images/M/MV5BYmE0MTFjOTYtMWYxNC00YjFjLTlhNzYtMWQ5ZDEwNjRmYzE1XkEyXkFqcGc%40._V1_.jpg",
    },
    {
      title: "Scene",
      theatre: "Mukta A2 Cinemas",
      genre: "Drama",
      poster: "https://images.filmibeat.com/img/2026/09/scene-45801788958404.jpg",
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
  "Mukta A2 Cinemas": 700,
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

const dates = [
  "16/12/2026",
  "17/12/2026",
  "18/12/2026",
  "19/12/2026",
];

const times = ["10:00 AM", "1:30 PM", "6:00 PM", "9:30 PM"];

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

  const [bookingDate, setBookingDate] = useState(dates[0]);
  const [showTime, setShowTime] = useState(times[0]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const [paymentStage, setPaymentStage] = useState("selection");
  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");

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

  // AFTER SUCCESSFUL LOGIN, OPEN DEMO PAYMENT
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

  // AUTHENTICATION HEADERS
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

  // OPEN MOVIE BOOKING
  const openBooking = (movie) => {
    setSelectedMovie(movie);
    setSelectedSeats([]);
    setBookingDate(dates[0]);
    setShowTime(times[0]);
    setPaymentStage("selection");
    setPaymentSuccess(null);
    setPaymentError("");
  };

  // CLOSE BOOKING
  const closeBooking = () => {
    if (isPaying) return;

    setSelectedMovie(null);
    setSelectedSeats([]);
    setPaymentStage("selection");
    setPaymentSuccess(null);
    setPaymentError("");
  };

  // SELECT OR DESELECT SEATS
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

  // SELECT RECOMMENDED SEATS
  const selectBestSeats = () => {
    if (isPaying || paymentStage !== "selection") return;

    setSelectedSeats(
      bestSeats.filter((id) => !bookedSeats.includes(id))
    );
  };

  // CONFIRM TICKETS: OPEN SIGNUP / LOGIN
  const continueToPayment = () => {
    if (!selectedSeats.length) {
      alert("Please select your seats first.");
      return;
    }

    if (typeof onRequireAuth !== "function") {
      setPaymentError(
        "Authentication screen could not be opened. Please check App.jsx."
      );
      return;
    }

    setPaymentError("");
    onRequireAuth();
  };

  // DEMO UPI PAYMENT AND BOOKING
  const payUsingUpiDemo = async () => {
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

      // OPEN THE DIGITAL TICKET AUTOMATICALLY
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

  return (
    <div className="home-page">
      {/* NAVIGATION BAR */}
      <nav className="navbar">
        <h1 className="logo">IMOVIES</h1>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#movies">Movies</a>
        </div>

        <div className="city-selector">
          <span>📍</span>

          <select
            value={city}
            onChange={(event) => {
              setCity(event.target.value);
              setSearch("");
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

              <button className="profile-btn" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <span>Welcome, Movie Lover!</span>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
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
              <img src={movie.poster} alt={movie.title} />
              <span>{movie.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MOVIES SECTION */}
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

                <button onClick={() => openBooking(movie)}>
                  Book Tickets
                </button>
              </div>
            </div>
          ))}

          {filteredMovies.length === 0 && (
            <p>No movies found.</p>
          )}
        </div>
      </section>

      {/* BOOKING WINDOW */}
      {selectedMovie && (
        <div className="booking-overlay" onClick={closeBooking}>
          <div
            className="booking-window"
            onClick={(event) => event.stopPropagation()}
          >
            {/* BOOKING HEADER */}
            <div className="booking-heading">
              <div>
                <h2>Book Your Tickets</h2>

                <p>
                  {selectedMovie.title} · {city} · {selectedMovie.theatre}
                </p>

                <small>
                  {capacity} seats in this sample auditorium
                </small>
              </div>

              <button onClick={closeBooking} disabled={isPaying}>
                ✕ Close
              </button>
            </div>

            {/* SELECT DATE */}
            <h3>Select Date</h3>

            <div className="booking-options">
              {dates.map((date) => (
                <button
                  key={date}
                  className={bookingDate === date ? "active" : ""}
                  disabled={isPaying || paymentStage !== "selection"}
                  onClick={() => setBookingDate(date)}
                >
                  {date}
                </button>
              ))}
            </div>

            {/* SELECT SHOW TIME */}
            <h3>Select Show Time</h3>

            <div className="booking-options">
              {times.map((time) => (
                <button
                  key={time}
                  className={showTime === time ? "active" : ""}
                  disabled={isPaying || paymentStage !== "selection"}
                  onClick={() => setShowTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            {/* SEAT CATEGORIES */}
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

            {/* SCREEN */}
            <div className="screen-label">
              SCREEN
            </div>

            {/* SEAT LEGEND */}
            <div className="seat-legend">
              <span>🟩 Available</span>
              <span>🟥 Booked</span>
              <span>🟦 Selected</span>
              <span>🟨 Best view</span>
            </div>

            {/* SEAT MAP */}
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

            {/* BEST SEATS */}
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

            {/* BOOKING SUMMARY */}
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

              {/* ERROR MESSAGE */}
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

              {/* CONFIRM TICKETS */}
              {paymentStage === "selection" && (
                <>
                  <button
                    className="confirm-booking"
                    onClick={continueToPayment}
                    disabled={!selectedSeats.length || isPaying}
                  >
                    Confirm Tickets · ₹{totalPrice}
                  </button>

                  <small>
                    Select your seats and click Confirm Tickets to continue.
                  </small>
                </>
              )}

              {/* DEMO UPI PAYMENT */}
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
                    This is a college project simulation. No real UPI
                    transaction takes place and no money is charged.
                  </p>

                  <button
                    className="confirm-booking"
                    onClick={payUsingUpiDemo}
                    disabled={isPaying}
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

              {/* BOOKING CONFIRMED */}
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
