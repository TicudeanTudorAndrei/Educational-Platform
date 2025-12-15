import React, { useEffect, useState } from "react";
import styles from "./Stats.styles";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const Stats: React.FC = () => {
  const students_url = "http://localhost:3001/api/enrollments";
  const stats_url = "http://localhost:3001/api/enrollments/stats";
  const navigate = useNavigate();

  interface Student {
    _id: string;
    username: string;
    email: string;
  }

  interface Enrollment {
    _id: string;
    course: string;
    student: Student;
    cost: number;
    date: string;
  }

  interface StatsEntry {
    _id: { month: number };
    totalStudents: number;
  }

  const [students, setStudents] = useState<Enrollment[]>([]);
  const [statsData, setStatsData] = useState<StatsEntry[]>([]);
  const [searchText, setSearchText] = useState("");

  const handleSearch = () => {
    sessionStorage.setItem("searchText", searchText);
    navigate("/courses/professor");
  };

  const handleContact = () => navigate("/contact");
  const handleCourses = () => navigate("/courses/professor");
  const handleLogoutRoute = () => {
    sessionStorage.clear();
    navigate("/login");
  };

  useEffect(() => {
    const courseId = sessionStorage.getItem("statsCourseId");
    const token = sessionStorage.getItem("token");
    if (!courseId || !token) return;

    const fetchStudents = async () => {
      try {
        const response = await fetch(`${students_url}/${courseId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) throw new Error("Failed to fetch students");
        const data = await response.json();
        setStudents(data);
      } catch (error) {
        console.error("Error fetching enrolled students:", error);
      }
    };

    const fetchStats = async () => {
      try {
        const response = await fetch(stats_url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) throw new Error("Failed to fetch stats");
        const data = await response.json();
        setStatsData(data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStudents();
    fetchStats();
  }, []);

  const chartData = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const entry = statsData.find((item) => item._id.month === month);
    return {
      month,
      students: entry ? entry.totalStudents : 0,
    };
  });

  const enrollmentDates = students.map((s) => new Date(s.date).toDateString());
  const enrollmentSet = new Set(enrollmentDates);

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
        <h2 style={{ ...styles.title, marginTop: "2rem" }}>
          Enrollment Students List and Calendar for this Course:
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "50px",
          }}
        >
          <div style={{ flex: 1 }}>
            {students.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  fontSize: "1.5rem",
                  fontWeight: "bold",
                  color: "red",
                }}
              >
                No students enrolled
              </div>
            ) : (
              <ul style={styles.studentList}>
                {students.map((entry) => (
                  <li key={entry._id} style={styles.studentItem}>
                    <div>{entry.student.username}</div>
                    <div>{entry.student.email}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div
            style={{
              flex: 1,
              maxWidth: "300px",
              maxHeight: "300px",
              margin: "0 auto",
              backgroundColor: "#e66a2c",
              borderRadius: "10px",
              padding: "20px",
            }}
          >
            <Calendar
              tileClassName={({ date, view }) => {
                if (view === "month") {
                  if (enrollmentSet.has(date.toDateString())) {
                    return "highlight";
                  }
                  const day = date.getDay();
                  if (day === 0 || day === 6) {
                    return "weekend";
                  }
                  return "notHighlight";
                }
              }}
            />
          </div>
        </div>

        <h2 style={{ ...styles.title, marginTop: "2rem" }}>
          Overall Monthly Enrollments Statistics:
        </h2>

        <ResponsiveContainer
          width="80%"
          height={200}
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            padding: "1.5rem",
            borderRadius: "8px",
          }}
        >
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="5 5" stroke="#ddd" />
            <XAxis
              dataKey="month"
              label={{
                value: "Month",
                position: "insideBottom",
                offset: -5,
                fontSize: "1.2rem",
                fontWeight: "bold",
                fill: "#e66a2c",
              }}
              tick={{ fill: "#fff", fontSize: "0.7rem", fontWeight: "bold" }}
            />
            <YAxis
              label={{
                value: "Students",
                angle: -90,
                position: "insideLeft",
                fontSize: "1.2rem",
                fontWeight: "bold",
                fill: "#e66a2c",
              }}
              tick={{ fill: "#fff", fontSize: "0.7rem", fontWeight: "bold" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#333",
                borderColor: "#e66a2c",
                color: "#fff",
              }}
              labelStyle={{ fontWeight: "bold" }}
            />
            <Bar
              dataKey="students"
              fill="#e66a2c"
              radius={[10, 10, 0, 0]}
              barSize={30}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.footer}>
        Copyright @ 2025 EdThink Inc. All Rights Reserved
      </div>

      <style>
        {` 
            .react-calendar {
                font-size: 0.6rem;
                width: 100% !important;
                height: 100% !important;
                font-weight: bold;
            }
   
            .highlight {
                background: #e66a2c !important;
                color: black !important;
                font-weight: bold;      
                font-size: 0.6rem;
            }
    
            .notHighlight {
                background: #fff !important;
                color: #000 !important;
                font-size: 0.6rem;
                font-weight: bold;
            }
    
            .react-calendar__navigation__label {
                color: #000 !important;
                font-size: 0.7rem;
                font-weight: bold;
            }

            .react-calendar__month-view__weekdays {
                color: #000 !important;
                font-size: 0.7rem;
                font-weight: bold;
            }

            .react-calendar__navigation button {
                color: #000 !important;
                font-size: 0.7rem;
                font-weight: bold;
            }

            .react-calendar__navigation button:enabled:hover {
                background-color: #e66a2c !important;
                color: white !important;
                font-weight: bold;
            }

            .react-calendar__navigation__arrow {
                color: #000 !important;
                font-size: 0.6rem;
                font-weight: bold;
            }

            .weekend {
                background: #fff !important;
                font-size: 0.6rem;
                color: red !important;
                font-weight: bold;
            }
        `}
      </style>
    </div>
  );
};

export default Stats;
