import React, { useEffect, useState } from "react";
import styles from "./Contact.styles";
import { useNavigate } from "react-router-dom";

const Contact: React.FC = () => {
  const contactInfo = {
    address: "EdThink Street, Cluj-Napoca, Romania",
    phone: "+40 123 456 789",
    email: "edthink@contact.com",
    website: "http://127.0.0.1:3000",
    businessHours: {
      days: "Monday - Friday",
      hours: "08:00 - 20:00",
    },
  };

  const [loggedIn, setLoggedIn] = useState(
    sessionStorage.getItem("isLoggedIn") === "true"
  );

  const navigate = useNavigate();

  const handleContact = () => {
    navigate("/contact");
  };

  useEffect(() => {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    setLoggedIn(isLoggedIn);
  }, []);

  const handleCourses = () => {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    const role = sessionStorage.getItem("role");

    if (isLoggedIn) {
      if (role === "student") {
        navigate("/courses/student");
      } else {
        navigate("/courses/professor");
      }
    } else {
      navigate("/courses");
    }
  };

  const handleLoginRoute = () => {
    navigate("/login");
  };

  const handleLogoutRoute = () => {
    sessionStorage.clear();
    setLoggedIn(false);
    navigate("/login");
  };

  const handleLogoClick = () => {
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    const role = sessionStorage.getItem("role");

    if (isLoggedIn) {
      if (role === "student") {
        navigate("/student");
      } else {
        navigate("/professor");
      }
    } else {
      navigate("/courses");
    }
  };

  const [searchText, setSearchText] = useState("");
  const handleSearch = () => {
    sessionStorage.setItem("searchText", searchText);
    const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    const role = sessionStorage.getItem("role");

    if (isLoggedIn) {
      if (role === "student") {
        navigate("/courses/student");
      } else {
        navigate("/courses/professor");
      }
    } else {
      navigate("/courses");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div
          onClick={handleLogoClick}
          style={{ ...styles.logoContainer, cursor: "pointer" }}
        >
          <img src="/logo_img.png" alt="Logo" style={styles.logoImg} />
          <span style={styles.brandText}>
            <span style={styles.ed}>Ed</span>
            <span style={styles.think}>Think</span>
          </span>
        </div>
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
          <button
            onClick={loggedIn ? handleLogoutRoute : handleLoginRoute}
            style={styles.navLink}
          >
            {loggedIn ? "Logout" : "Login"}
          </button>
        </div>
      </div>

      <div style={styles.panel}>
        <div style={styles.contactCard}>
          <div style={styles.contactItem}>
            <strong>📌 Address:</strong>
            <div>
              <span style={{ marginLeft: "1rem" }}>{contactInfo.address}</span>
            </div>
          </div>

          <div style={styles.contactItem}>
            <strong>☎️ Phone:</strong>
            <div>
              <span style={{ marginLeft: "1rem" }}>{contactInfo.phone}</span>
            </div>
          </div>

          <div style={styles.contactItem}>
            <strong>📫 Email:</strong>
            <div>
              <span style={{ marginLeft: "1rem" }}>{contactInfo.email}</span>
            </div>
          </div>

          <div style={styles.contactItem}>
            <strong>🌎 Website:</strong>
            <div>
              <span style={{ marginLeft: "1rem" }}>
                <a href={contactInfo.website} style={styles.contactLink}>
                  {contactInfo.website}
                </a>
              </span>
            </div>
          </div>

          <div style={styles.contactItem}>
            <strong>⏱️ Business Hours:</strong>
            <div>
              <span style={{ marginLeft: "1rem" }}>
                {contactInfo.businessHours.days},
              </span>
            </div>
            <div>
              <span style={{ marginLeft: "1rem" }}>
                {contactInfo.businessHours.hours}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.footer}>
        Copyright @ 2025 EdThink Inc. All Rights Reserved
      </div>
    </div>
  );
};

export default Contact;
