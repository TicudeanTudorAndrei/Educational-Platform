const express = require("express");
const router = express.Router();

const { createCourse, getCourses, getCoursesOffers, getCoursesByName, filterCourses, getEnrolledCourses, updateCourse, deleteCourse, 
    getCoursesStudentNotEnrolled,  filterCoursesStudentNotEnrolled, getCoursesByNameStudentNotEnrolled, getCoursesProfessorOwned, filterCoursesProfessorOwned, getCoursesByNameProfessorOwned} = require("../controllers/courseController");
const { authMiddleware } = require("../middleware/authMiddleware");

router.post("/", authMiddleware(["professor"]), createCourse); //create course
router.put("/:id", authMiddleware(["professor"]), updateCourse); //update course + automatically take care of offers
router.delete("/:id", authMiddleware(["professor"]), deleteCourse); //delete courses
router.get("/", getCourses); //get all courses in database
router.get("/offers", getCoursesOffers); //get all courses that have offers

router.get("/filter", filterCourses); //filter all courses in database (name, date, category)
router.get("/name/:name", getCoursesByName); //search courses by name for search engine (name)

router.get("/student/:id/filter", authMiddleware(["student"]), filterCoursesStudentNotEnrolled); //filter all courses in database (name, date, category) + exclude courses that the student IS enrolled in
router.get("/student/name/:name/:id", authMiddleware(["student"]), getCoursesByNameStudentNotEnrolled); //search courses by name for search engine (name) + exclude courses that the student IS enrolled in

router.get("/enrolled/:id", authMiddleware(["student"]), getEnrolledCourses); //get all courses that a student IS enrolled in
router.get("/student/:id", authMiddleware(["student"]), getCoursesStudentNotEnrolled); //get all courses that a student IS NOT enrolled in

router.get("/owned/:id", authMiddleware(["professor"]), getCoursesProfessorOwned); //get all courses of a professor
router.get("/owned/:id/filter", authMiddleware(["professor"]), filterCoursesProfessorOwned); //filter all courses in database (name, date, category) + exclude courses that the student IS enrolled in
router.get("/owned/name/:name/:id", authMiddleware(["professor"]), getCoursesByNameProfessorOwned); //search courses by name for search engine (name) + exclude courses that the student IS enrolled in
module.exports = router;
