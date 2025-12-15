import React, { useEffect, useState } from "react";
import styles from "./CoursesProf.styles";
import { useNavigate } from "react-router-dom";

const CoursesProf: React.FC = () => {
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
  const [searchText, setSearchText] = useState(
    () => sessionStorage.getItem("searchText") || ""
  );
  const [name, setName] = useState("");
  const [field, setField] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  const course_url = "http://localhost:3001/api/courses/owned";
  const filter_course_url = "http://localhost:3001/api/courses/owned";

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
    navigate("/courses/professor");
  };

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const storedText = sessionStorage.getItem("searchText") || "";
        const userId = sessionStorage.getItem("userId");
        const token = sessionStorage.getItem("token");

        if (!userId || !token) {
          console.warn("Missing userId or token in sessionStorage");
          return;
        }

        const search = storedText.trim();
        const url =
          search === ""
            ? `${course_url}/${userId}`
            : `${course_url}/name/${encodeURIComponent(search)}/${userId}`;

        const res = await fetch(url, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data: Course[] = await res.json();
        setCourses(data);

        sessionStorage.setItem("searchText", "");
        setName(search);
      } catch (err) {
        console.error("Failed to fetch offers:", err);
      }
    };

    fetchOffers();
  }, []);

  const [showForm, setShowForm] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: "",
    description: "",
    field: "",
    startDate: "",
    endDate: "",
    sessions: 0,
    cost: 0,
    oldCost: 0,
    seats: 0,
    languages: "",
  });

  const [showEditForm, setShowEditForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    field: "",
    startDate: "",
    endDate: "",
    sessions: 0,
    cost: 0,
    oldCost: 0,
    seats: 0,
    languages: "",
  });

  const handleModify = (course: any) => {
    if (!course) return;

    setSelectedCourse(course);
    setEditForm({
      title: course.title ?? "",
      description: course.description ?? "",
      field: course.field ?? "",
      startDate: course.startDate?.slice(0, 10) ?? "",
      endDate: course.endDate?.slice(0, 10) ?? "",
      sessions: course.sessions ?? 0,
      cost: course.cost ?? 0,
      oldCost: course.cost ?? 0,
      seats: course.seats ?? 0,
      languages: Array.isArray(course.languages)
        ? course.languages.join(", ")
        : "",
    });
    setShowEditForm(true);
  };

  const handleStats = (course: any) => {
    sessionStorage.setItem("statsCourseId", course._id);
    navigate("/courses/professor/stats");
  };

  const handleUpdateCourse = async () => {
    const token = sessionStorage.getItem("token");

    try {
      const updatedData = {
        ...editForm,
        languages: editForm.languages.split(",").map((lang) => lang.trim()),
        oldCost: editForm.cost,
        isOffer: false,
      };

      const res = await fetch(
        `http://localhost:3001/api/courses/${selectedCourse._id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedData),
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Failed to update course:", errorText);
        alert(`Error updating course: ${errorText}`);
        return;
      }

      alert(`Successfully updated course: "${editForm.title}"`);

      setShowEditForm(false);
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error("Unexpected error updating course:", err);
      alert("Unexpected error while updating the course. Please try again.");
    }
  };

  const handleDelete = async (course: any) => {
    const isConfirmed = window.confirm(
      `Are you sure you want to delete the course: "${course.title}"? This action cannot be undone.`
    );

    if (!isConfirmed) {
      return;
    }

    const token = sessionStorage.getItem("token");

    try {
      const res = await fetch(
        `http://localhost:3001/api/courses/${course._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Failed to delete course:", errorText);
        alert(`Error deleting course: ${errorText}`);
        return;
      }

      alert(`Successfully deleted course: "${course.title}"`);

      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error("Unexpected error deleting course:", err);
      alert("Unexpected error while deleting the course. Please try again.");
    }
  };

  const handleAddCourse = async () => {
    const token = sessionStorage.getItem("token");

    try {
      const courseData = {
        ...newCourse,
        languages: newCourse.languages.split(",").map((lang) => lang.trim()),
        isOffer: false,
        oldCost: newCourse.cost,
      };

      const res = await fetch("http://localhost:3001/api/courses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(courseData),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Failed to add course:", errorText);
        alert(`Error adding course: ${errorText}`);
        return;
      }

      const newCreatedCourse = await res.json();

      setShowForm(false);
      setNewCourse({
        title: "",
        description: "",
        field: "",
        startDate: "",
        endDate: "",
        sessions: 0,
        cost: 0,
        oldCost: 0,
        seats: 0,
        languages: "",
      });

      alert(`Successfully added course: "${newCreatedCourse.title}"`);

      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error("Unexpected error adding course:", err);
      alert("Unexpected error while adding the course. Please try again.");
    }
  };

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
            <div style={styles.courseActions}>
              <button
                onClick={() => handleStats(course)}
                style={styles.actionButton}
              >
                Stats
              </button>
              <button
                onClick={() => handleModify(course)}
                style={styles.actionButton}
              >
                Modify
              </button>
              <button
                onClick={() => handleDelete(course)}
                style={styles.actionButton}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.panel}>
        <div
          style={{
            marginBottom: "20px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <button style={styles.addButton} onClick={() => setShowForm(true)}>
            Add Course
          </button>
        </div>

        {showForm && (
          <div style={styles.popupOverlay}>
            <div style={styles.popupForm}>
              <h2 style={styles.addText}>Add New Course</h2>
              <input
                type="text"
                placeholder="Title"
                value={newCourse.title}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, title: e.target.value })
                }
                style={styles.input}
              />
              <textarea
                placeholder="Description"
                value={newCourse.description}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, description: e.target.value })
                }
                style={styles.input}
              />
              <select
                value={newCourse.field}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, field: e.target.value })
                }
                style={styles.input}
              >
                <option value="">Select Field</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Engineering">Engineering</option>
                <option value="Physics">Physics</option>
                <option value="Arts">Arts</option>
              </select>
              <div style={styles.inputGroup}>
                <label style={styles.label}>
                  Start Date
                  <input
                    type="date"
                    value={newCourse.startDate}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, startDate: e.target.value })
                    }
                    style={styles.input}
                  />
                </label>

                <label style={styles.label}>
                  End Date
                  <input
                    type="date"
                    value={newCourse.endDate}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, endDate: e.target.value })
                    }
                    style={styles.input}
                  />
                </label>
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>
                  Sessions
                  <input
                    type="number"
                    value={newCourse.sessions}
                    onChange={(e) =>
                      setNewCourse({
                        ...newCourse,
                        sessions: Number(e.target.value),
                      })
                    }
                    style={styles.input}
                  />
                </label>

                <label style={styles.label}>
                  Cost
                  <input
                    type="number"
                    value={newCourse.cost}
                    onChange={(e) =>
                      setNewCourse({
                        ...newCourse,
                        cost: Number(e.target.value),
                      })
                    }
                    style={styles.input}
                  />
                </label>

                <label style={styles.label}>
                  Seats
                  <input
                    type="number"
                    value={newCourse.seats}
                    onChange={(e) =>
                      setNewCourse({
                        ...newCourse,
                        seats: Number(e.target.value),
                      })
                    }
                    style={styles.input}
                  />
                </label>
              </div>
              <input
                type="text"
                placeholder="Languages (comma-separated)"
                value={newCourse.languages}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, languages: e.target.value })
                }
                style={styles.input}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 10,
                }}
              >
                <button style={styles.submitButton} onClick={handleAddCourse}>
                  Submit
                </button>
                <button
                  style={styles.cancelButton}
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {showEditForm && (
        <div style={styles.popupOverlay}>
          <div style={styles.popupForm}>
            <h2 style={styles.addText}>Modify Course</h2>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) =>
                setEditForm({ ...editForm, title: e.target.value })
              }
              placeholder="Title"
              style={styles.input}
            />
            <textarea
              value={editForm.description}
              onChange={(e) =>
                setEditForm({ ...editForm, description: e.target.value })
              }
              placeholder="Description"
              style={styles.input}
            />
            <select
              value={editForm.field}
              onChange={(e) =>
                setEditForm({ ...editForm, field: e.target.value })
              }
              style={styles.input}
            >
              <option value="">Select Field</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Engineering">Engineering</option>
              <option value="Physics">Physics</option>
              <option value="Arts">Arts</option>
            </select>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Start Date</label>
              <input
                type="date"
                value={editForm.startDate}
                onChange={(e) =>
                  setEditForm({ ...editForm, startDate: e.target.value })
                }
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>End Date</label>
              <input
                type="date"
                value={editForm.endDate}
                onChange={(e) =>
                  setEditForm({ ...editForm, endDate: e.target.value })
                }
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Sessions</label>
              <input
                type="number"
                value={editForm.sessions}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    sessions: parseInt(e.target.value),
                  })
                }
                placeholder="Sessions"
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Cost</label>
              <input
                type="number"
                value={editForm.cost}
                onChange={(e) =>
                  setEditForm({ ...editForm, cost: parseFloat(e.target.value) })
                }
                placeholder="Cost"
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Seats</label>
              <input
                type="number"
                value={editForm.seats}
                onChange={(e) =>
                  setEditForm({ ...editForm, seats: parseInt(e.target.value) })
                }
                placeholder="Seats"
                style={styles.input}
              />
            </div>
            <input
              type="text"
              value={editForm.languages}
              onChange={(e) =>
                setEditForm({ ...editForm, languages: e.target.value })
              }
              placeholder="Languages (comma separated)"
              style={styles.input}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 10,
              }}
            >
              <button onClick={handleUpdateCourse} style={styles.submitButton}>
                Save Changes
              </button>
              <button
                onClick={() => setShowEditForm(false)}
                style={styles.cancelButton}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.footer}>
        Copyright @ 2025 EdThink Inc. All Rights Reserved
      </div>
    </div>
  );
};

export default CoursesProf;
