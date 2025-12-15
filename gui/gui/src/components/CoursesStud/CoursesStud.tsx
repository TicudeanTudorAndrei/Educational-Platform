import React, { useEffect, useState } from "react";
import styles from "./CoursesStud.styles";
import { useNavigate } from "react-router-dom";

const CoursesStud: React.FC = () => {
  const [courses, setCourses] = useState([]);
  const [searchText, setSearchText] = useState(
    () => sessionStorage.getItem("searchText") || ""
  );
  const [name, setName] = useState("");
  const [field, setField] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  const course_url = "http://localhost:3001/api/courses/student";
  const filter_course_url = "http://localhost:3001/api/courses/student";

  const handleSearch = async () => {
    try {
      const queryString = new URLSearchParams({
        name: name,
        field: field,
        startDate: startDate,
        endDate: endDate,
      }).toString();
      const userId = sessionStorage.getItem("userId");
      const token = sessionStorage.getItem("token");
      const res = await fetch(
        `${filter_course_url}/${userId}/filter?${queryString}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (res.ok) {
        const data = await res.json();
        setCourses(data);
      } else {
        console.error("Failed to fetch filtered courses");
      }
    } catch (err) {
      console.error("Error fetching filtered courses:", err);
    }
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/login");
  };

  const handleContact = () => {
    navigate("/contact");
  };

  const handleCourses = () => {
    navigate("/courses/student");
  };

  const handleEnroll = async (courseId: string) => {
    const token = sessionStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:3001/api/enrollments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ courseId }),
      });

      if (!response.ok) {
        throw new Error("Failed to enroll");
      }

      const result = await response.json();
      alert(`Successfully enrolled in course`);

      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error("Error enrolling:", err);
      alert("Failed to enroll. Please try again.");
    }
  };

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const storedText = sessionStorage.getItem("searchText") || "";
        const userId = sessionStorage.getItem("userId");
        const token = sessionStorage.getItem("token");
        const url =
          storedText.trim() === ""
            ? `${course_url}/${userId}`
            : `${course_url}/name/${storedText}/${userId}`;

        const res = await fetch(url, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        setCourses(data);
        sessionStorage.setItem("searchText", "");
        setName(searchText);
      } catch (err) {
        console.error("Failed to fetch offers:", err);
      }
    };

    fetchOffers();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <a href="/student" style={styles.logoContainer}>
          <img src="/logo_img.png" alt="Logo" style={styles.logoImg} />
          <span style={styles.brandText}>
            <span style={styles.ed}>Ed</span>
            <span style={styles.think}>Think</span>
          </span>
        </a>

        <div style={styles.navLinks}>
          <button onClick={handleCourses} style={styles.navLink}>
            Courses
          </button>
          <button onClick={handleContact} style={styles.navLink}>
            Contact
          </button>
          <button onClick={handleLogout} style={styles.navLink}>
            Logout
          </button>
        </div>
      </div>

      <div style={styles.filterPanel}>
        <div style={styles.searchBar}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Search course by name..."
            style={styles.searchInput}
          />
        </div>

        <select
          value={field}
          onChange={(e) => setField(e.target.value)}
          style={styles.dropdown}
        >
          <option value="">All Fields</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Engineering">Engineering</option>
          <option value="Physics">Physics</option>
          <option value="Arts">Arts</option>
        </select>

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          style={styles.datePicker}
          placeholder="Start Date"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          style={styles.datePicker}
          placeholder="End Date"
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

      <div></div>

      <div style={styles.panel}>
        <div style={styles.coursesContainer}>
          {courses.map((course: any) => (
            <div key={course._id} style={styles.courseCard}>
              <div style={styles.courseHeader}>
                <span style={styles.courseTitle}>{course.title}</span>
                {course.isOffer && <span style={styles.offerBadge}>OFFER</span>}
                <span style={styles.courseField}>{course.field}</span>
              </div>
              <div style={styles.courseDescription}>{course.description}</div>
              <div style={styles.courseDetailsRow1}>
                <span>
                  {new Date(course.startDate).toLocaleDateString()} ➜{" "}
                  {new Date(course.endDate).toLocaleDateString()}
                </span>
                <span>{course.sessions} sessions</span>
              </div>
              <div style={styles.courseDetailsRow2}>
                <span>{course.seats} seats</span>
                <span>Lang: {course.languages.join(", ")}</span>
              </div>
              <div style={styles.coursePrice}>${course.cost}</div>
              <button
                style={{
                  ...styles.enrollButton,
                  backgroundColor: course.seats > 0 ? "limegreen" : "red",
                  cursor: course.seats > 0 ? "pointer" : "not-allowed",
                }}
                disabled={course.seats === 0}
                onClick={() => {
                  if (course.seats > 0) {
                    handleEnroll(course._id);
                  }
                }}
              >
                Enroll
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.footer}>
        Copyright @ 2025 EdThink Inc. All Rights Reserved
      </div>
    </div>
  );
};

export default CoursesStud;
