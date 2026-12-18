
import { useState } from "react";
import Intro from "./Intro";
import Home from "./Home";
import Ticket from "./Ticket";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const getTicketReference = () => {
  const match = window.location.pathname.match(/^\/ticket\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
};

function App() {
  const [ticketReference] = useState(getTicketReference);
  const [showIntro, setShowIntro] = useState(!ticketReference);
  const [authPage, setAuthPage] = useState(null);

  const [authUser, setAuthUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("imoviesUser"));
    } catch {
      return null;
    }
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (ticketReference) {
    return <Ticket bookingReference={ticketReference} />;
  }

  if (showIntro) {
    return <Intro onFinish={() => setShowIntro(false)} />;
  }

  // ========================================
  // SIGNUP
  // ========================================

  const handleSignup = async (formData) => {
    try {
      setLoading(true);
      setMessage("");

      const mobile = formData.mobile.trim().replace(/[\s()-]/g, "");
      const email = formData.email.trim().toLowerCase();

      if (!/^\+?\d{10,15}$/.test(mobile)) {
        setMessage("Please enter a valid mobile number.");
        return;
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setMessage("Please enter a valid email address or leave it empty.");
        return;
      }

      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          mobile,
          email: email || null,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Signup failed.");
        return;
      }

      setMessage("Account created successfully! Please login.");
      setAuthPage("login");

    } catch (error) {
      console.error("Signup error:", error);
      setMessage("Cannot connect to server. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // LOGIN USING MOBILE NUMBER
  // ========================================

  const handleLogin = async (formData) => {
    try {
      setLoading(true);
      setMessage("");

      const mobile = formData.mobile.trim().replace(/[\s()-]/g, "");

      if (!/^\+?\d{10,15}$/.test(mobile)) {
        setMessage("Please enter a valid mobile number.");
        return;
      }

      if (!formData.password) {
        setMessage("Please enter your password.");
        return;
      }

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Mobile number or password is incorrect.");
        return;
      }

      const token = data.token || data.accessToken;
      const user = data.user || data.data?.user;

      if (!token || !user) {
        setMessage("Login response is missing user or token.");
        return;
      }

      localStorage.setItem("imoviesToken", token);
      localStorage.setItem("imoviesUser", JSON.stringify(user));

      setAuthUser(user);
      setAuthPage(null);
      setMessage("");

      window.dispatchEvent(new Event("userLoggedIn"));

    } catch (error) {
      console.error("Login error:", error);
      setMessage("Cannot connect to server. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // LOGOUT
  // ========================================

  const handleLogout = () => {
    localStorage.removeItem("imoviesToken");
    localStorage.removeItem("imoviesUser");

    setAuthUser(null);
    setAuthPage(null);
    setMessage("");
  };

  // ========================================
  // BOOKING CONFIRMATION
  // ========================================

  const handleBookingConfirmed = (booking) => {
    if (booking?.ticketUrl) {
      window.location.href = booking.ticketUrl;
    } else if (booking?.bookingReference) {
      window.location.href = `/ticket/${booking.bookingReference}`;
    }
  };

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <>
      <div style={{ display: authPage ? "none" : "block" }}>
        <Home
          user={authUser}
          onLogout={handleLogout}
          onRequireAuth={() => {
            setMessage("");
            setAuthPage("signup");
          }}
          onBookingConfirmed={handleBookingConfirmed}
        />
      </div>

      {authPage && (
        <div className="auth-screen">
          <div className="auth-card">

            <button
              className="auth-close"
              type="button"
              onClick={() => {
                setAuthPage(null);
                setMessage("");
              }}
            >
              ×
            </button>

            <h1>IMOVIES</h1>

            <h2>
              {authPage === "signup" ? "Create Account" : "Welcome Back"}
            </h2>

            <p className="auth-subtitle">
              {authPage === "signup"
                ? "Create your account to confirm your tickets"
                : "Login to continue your booking"}
            </p>

            {message && (
              <p className="auth-message">{message}</p>
            )}

            {/* SIGNUP */}

            {authPage === "signup" ? (
              <form
                onSubmit={(event) => {
                  event.preventDefault();

                  const form = event.currentTarget;

                  handleSignup({
                    name: form.elements.name.value,
                    mobile: form.elements.mobile.value,
                    email: form.elements.email.value,
                    password: form.elements.password.value,
                  });
                }}
              >

                <input
                  name="name"
                  type="text"
                  placeholder="Full Name"
                  autoComplete="name"
                  required
                />

                <input
                  name="mobile"
                  type="tel"
                  placeholder="Mobile Number"
                  autoComplete="tel"
                  maxLength="16"
                  required
                />

                <input
                  name="email"
                  type="text"
                  placeholder="Email Address (Optional)"
                  autoComplete="email"
                />

                <input
                  name="password"
                  type="password"
                  placeholder="Password"
                  autoComplete="new-password"
                  minLength="6"
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading ? "Creating Account..." : "SIGN UP"}
                </button>

              </form>
            ) : (

              /* LOGIN */

              <form
                onSubmit={(event) => {
                  event.preventDefault();

                  const form = event.currentTarget;

                  handleLogin({
                    mobile: form.elements.mobile.value,
                    password: form.elements.password.value,
                  });
                }}
              >

                <input
                  name="mobile"
                  type="tel"
                  placeholder="Registered Mobile Number"
                  autoComplete="tel"
                  maxLength="16"
                  required
                />

                <input
                  name="password"
                  type="password"
                  placeholder="Password"
                  autoComplete="current-password"
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading ? "Logging In..." : "LOGIN"}
                </button>

              </form>
            )}

            {/* SWITCH SIGNUP / LOGIN */}

            <p className="auth-switch">
              {authPage === "signup"
                ? "Already have an account?"
                : "Don't have an account?"}

              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setMessage("");
                  setAuthPage(
                    authPage === "signup" ? "login" : "signup"
                  );
                }}
              >
                {authPage === "signup" ? "Login" : "Sign Up"}
              </button>
            </p>

            <button
              className="continue-browsing"
              type="button"
              onClick={() => {
                setAuthPage(null);
                setMessage("");
              }}
            >
              Continue Browsing Movies
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default App;
