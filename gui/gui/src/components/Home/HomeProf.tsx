import React, { useEffect, useState } from "react";
import styles from "./Home.styles";
import { useNavigate } from "react-router-dom";

const HomeProf: React.FC = () => {
  type Course = {
    _id: string;
    title: string;
    description: string;
    field: string;
    startDate: string;
    endDate: string;
    sessions: number;
    cost: number;
    oldCost: number;
    seats: number;
    languages: string[];
    isOffer?: boolean;
  };

  const [courses, setCourses] = useState<Course[]>([]);
  const course_url = "http://localhost:3001/api/courses/owned";
  const navigate = useNavigate();

  const [searchText, setSearchText] = useState("");
  const handleSearch = () => {
    sessionStorage.setItem("searchText", searchText);
    navigate("/courses/professor");
  };

  const handleContact = () => {
    navigate("/contact");
  };

  const handleCourses = () => {
    navigate("/courses/professor");
  };

  const handleLogoutRoute = () => {
    sessionStorage.clear();
    navigate("/login");
  };

  useEffect(() => {
    const userId = sessionStorage.getItem("userId");
    const fetchCourses = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const res = await fetch(`${course_url}/${userId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data: Course[] = await res.json();
        setCourses(data);
      } catch (err) {
        console.error("Failed to fetch offers:", err);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <a href="/professor" style={styles.logoContainer}>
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
          <button onClick={handleLogoutRoute} style={styles.navLink}>
            Logout
          </button>
        </div>
      </div>

      <div style={styles.panel}>
        <div style={styles.welcomeContainer}>
          <h2 style={styles.welcomeHeader}>
            <span style={styles.whiteText}>Welcome to </span>
            <span style={styles.orangeText}>Ed</span>
            <span style={styles.whiteText}>Think, </span>
            <span style={styles.orangeText}>
              {sessionStorage.getItem("username")}
            </span>
            <span style={styles.whiteText}>! Courses that you teach:</span>
          </h2>
        </div>

        <div style={styles.coursesContainer}>
          {courses.map((course: any) => (
            <div key={course._id} style={styles.courseCard2}>
              <div style={styles.courseHeader}>
                <span style={styles.courseTitle2}>{course.title}</span>
                <span style={styles.courseField}>{course.field}</span>
              </div>
              <div style={styles.courseDescription2}>{course.description}</div>
              <div style={styles.courseDetailsRow1}>
                <span>
                  {new Date(course.startDate).toLocaleDateString()} ➜{" "}
                  {new Date(course.endDate).toLocaleDateString()}
                </span>
                <span>{course.sessions} sessions</span>
              </div>
              <div style={styles.courseDetailsRow2}>
                <span>Lang: {course.languages.join(", ")}</span>
              </div>
              <button style={styles.courseButton}>
                Course Contents (IN WORK)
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

export default HomeProf;
