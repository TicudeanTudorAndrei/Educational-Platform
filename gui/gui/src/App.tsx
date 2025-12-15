import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login/Login";
import Contact from "./components/Contact/Contact";
import Register from "./components/Register/Register";
import Home from "./components/Home/Home";
import Stats from "./components/Stats/Stats";
import HomeStud from "./components/Home/HomeStud";
import HomeProf from "./components/Home/HomeProf";
import Courses from "./components/Courses/Courses";
import CoursesProf from "./components/CoursesProf/CoursesProf";
import CoursesStud from "./components/CoursesStud/CoursesStud";
import ProtectedRoute from "./ProtectedRoute";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />

        <Route
          path="/courses/professor"
          element={
            <ProtectedRoute allowedRoles={["professor"]}>
              <CoursesProf />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses/professor/stats"
          element={
            <ProtectedRoute allowedRoles={["professor"]}>
              <Stats />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courses/student"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <CoursesStud />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <HomeStud />
            </ProtectedRoute>
          }
        />

        <Route
          path="/professor"
          element={
            <ProtectedRoute allowedRoles={["professor"]}>
              <HomeProf />
            </ProtectedRoute>
          }
        />
        {}
      </Routes>
    </Router>
  );
};

export default App;
