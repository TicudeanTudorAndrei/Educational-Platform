import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Login.styles";

const Login: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isHover, setIsHover] = useState(false);
  const navigate = useNavigate();

  const users_url = "http://localhost:3001/api/auth/login";

  const [searchText, setSearchText] = useState("");
  const handleSearch = () => {
    sessionStorage.setItem("searchText", searchText);
    navigate("/courses");
  };

  const handleContact = () => {
    navigate("/contact");
  };

  const handleCourses = () => {
    navigate("/courses");
  };

  const handleLoginRoute = () => {
    navigate("/login");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch(`${users_url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorMessage = await response.json();
        throw new Error(
          errorMessage.message || "Login failed. Please try again."
        );
      }

      const data = await response.json();

      sessionStorage.setItem("userId", data.user._id);
      sessionStorage.setItem("email", data.user.email);
      sessionStorage.setItem("username", data.user.username);
      sessionStorage.setItem("role", data.user.role);
      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("isLoggedIn", "true");

      navigate(data.user.role === "professor" ? "/professor" : "/student");
    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <a href="/" style={styles.logoContainer}>
          <img src="/logo_img.png" alt="Logo" style={styles.logoImg} />
          <span style={styles.brandText}>
            <span style={styles.ed}>Ed</span>
            <span style={styles.think}>Think</span>
          </span>
        </a>
        <div style={styles.searchBar}>
          <input
            type="text"
            placeholder="Search course..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={styles.searchInput}
          />
          <button style={styles.searchButton} onClick={handleSearch}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="white"
              stroke="white"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path d="M10 2a8 8 0 105.29 14.29l5.4 5.4a1 1 0 001.42-1.42l-5.4-5.4A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z" />
            </svg>
          </button>
        </div>
        <div style={styles.navLinks}>
          <button onClick={handleCourses} style={styles.navLink}>
            Courses
          </button>
          <button onClick={handleContact} style={styles.navLink}>
            Contact
          </button>
          <button onClick={handleLoginRoute} style={styles.navLink}>
            Login
          </button>
        </div>
      </div>

      <div style={styles.panel}>
        <div style={styles.formContainer}>
          <form style={styles.form} onSubmit={handleLogin}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                style={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                style={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <div style={styles.errorMessage}>{error}</div>}
            <button
              style={{
                ...styles.button,
                ...(isHover ? styles.buttonHover : {}),
              }}
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
              type="submit"
            >
              Login
            </button>
          </form>
          <Link to="/register" style={styles.registerLink}>
            Don't have an account?
          </Link>
        </div>
      </div>

      <div style={styles.footer}>
        Copyright @ 2025 EdThink Inc. All Rights Reserved
      </div>
    </div>
  );
};

export default Login;
