import React, { useEffect, useState } from "react";
import styles from "./Home.styles";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const [offers, setOffers] = useState([]);
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(
    null
  );

  const course_offers_url = "http://localhost:3001/api/courses/offers";
  const navigate = useNavigate();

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

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const userLocation = { lat: latitude, lon: longitude };
          setLocation(userLocation);
          localStorage.setItem("userLocation", JSON.stringify(userLocation));
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Could not retrieve your location.");
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }

    const fetchOffers = async () => {
      try {
        const res = await fetch(`${course_offers_url}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        setOffers(data);
      } catch (err) {
        console.error("Failed to fetch offers:", err);
      }
    };

    fetchOffers();
  }, []);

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
        <div style={styles.welcomeContainer}>
          <h2 style={styles.welcomeHeader}>
            <span style={styles.whiteText}>Welcome to </span>
            <span style={styles.orangeText}>Ed</span>
            <span style={styles.whiteText}>Think !</span>
          </h2>
          <h2 style={styles.welcomeHeader2}>
            <span style={styles.whiteText}>
              Take a look at our educational offers:
            </span>
          </h2>
        </div>

        <div style={styles.offersContainer}>
          {offers.map((course: any) => (
            <div key={course._id} style={styles.courseCard}>
              {course.oldCost && (
                <div style={styles.oldPrice}>${course.oldCost}</div>
              )}
              <div style={styles.cardContent}>
                <h3 style={styles.courseTitle}>{course.title}</h3>
                <p style={styles.courseDescription}>{course.description}</p>
              </div>
              <div style={styles.priceRibbon}>NOW ONLY ${course.cost}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.footer}>
        <div>Copyright @ 2025 EdThink Inc. All Rights Reserved</div>
        {location && (
          <div
            style={{
              marginTop: "5px",
              fontStyle: "italic",
              fontSize: "14px",
              color: "#888",
            }}
          >
            {location.lat} - {location.lon}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
