import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Register.styles";

const Register: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("student");
  const [isHover, setIsHover] = useState(false);
  const navigate = useNavigate();

  const users_url = "http://localhost:3001/api/auth/register";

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

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch(`${users_url}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, role }),
      });

      if (!response.ok) {
        const errorMessage = await response.json();
        throw new Error(
          errorMessage.message || "Register failed. Please try again."
        );
      }

      setSuccessMessage("Register successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err: any) {
      console.error("Register error:", err);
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
          <form style={styles.form} onSubmit={handleRegister}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Name</label>
              <input
                type="username"
                style={styles.input}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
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
            <div style={styles.formGroup}>
              <label style={styles.label}>Role</label>
              <select
                style={styles.input}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="student">Student</option>
                <option value="professor">Professor</option>
              </select>
            </div>

            {error && <div style={styles.errorMessage}>{error}</div>}
            {successMessage && (
              <div style={styles.successMessage}>{successMessage}</div>
            )}
            <button
              style={{
                ...styles.button,
                ...(isHover ? styles.buttonHover : {}),
              }}
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
              type="submit"
            >
              Register
            </button>
          </form>
          <Link to="/login" style={styles.loginLink}>
            Already have an account?
          </Link>
        </div>
      </div>

      <div style={styles.footer}>
        Copyright @ 2025 EdThink Inc. All Rights Reserved
      </div>
    </div>
  );
};

export default Register;
