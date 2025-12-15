const express = require("express");
const router = express.Router();

const { enroll, getStatistics, getEnrollmentsByCourse } = require("../controllers/enrollmentController");
const { authMiddleware } = require("../middleware/authMiddleware");

router.post("/", authMiddleware(["student"]), enroll); //enroll student in course
router.get("/stats", authMiddleware(["professor"]), getStatistics); //statistics fot course
router.get("/:courseId", authMiddleware(["professor"]), getEnrollmentsByCourse); //current enrolled students

module.exports = router;