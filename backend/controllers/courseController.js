const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

exports.createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      field,
      startDate,
      endDate,
      sessions,
      cost,
      seats,
      languages,
    } = req.body;

    if (!title || !description || !field || !startDate || !endDate || !sessions || (cost < 0) || !languages || seats === undefined) {
      return res.status(400).json({ message: "Missing required course fields" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    if (start < today) {
      return res.status(400).json({ message: "startDate must be today or later" });
    }

    if (start >= end) {
      return res.status(400).json({ message: "startDate must be before endDate" });
    }

    if (seats <= 0) {
      return res.status(400).json({ message: "Seats must be greater than 0" });
    }

    if (!Array.isArray(languages) || languages.length === 0) {
      return res.status(400).json({ message: "At least one language must be provided" });
    }

    const course = new Course({
      ...req.body,
      oldCost: cost,
      isOffer: false,
      createdBy: req.user.id,
    });

    await course.save();
    res.status(201).json(course);
  } catch (err) {
    console.error("Error creating course:", err);
    res.status(500).json({ message: "Server error while creating course" });
  }
};

exports.getCourses = async (req, res) => {
  const { field, start, end } = req.query;
  let filter = {};
  if (field) filter.field = field;
  if (start && end) {
    filter.startDate = { $gte: new Date(start), $lte: new Date(end) };
  }
  const courses = await Course.find(filter);
  res.json(courses);
};

exports.getCoursesOffers = async (req, res) => {
  try {
    const today = new Date();
    const offers = await Course.find({
      isOffer: true,
      startDate: { $gte: today },
      $expr: { $lt: ["$cost", "$oldCost"] }
    });
    res.json(offers);
  } catch (err) {
    console.error("Error fetching offers:", err);
    res.status(500).json({ message: "Server error while fetching offers" });
  }
};

exports.getCoursesByName = async (req, res) => {
  const name = req.params.name;
  const regex = new RegExp(name, "i");

  try {
    const courses = await Course.find({ title: regex });
    res.json(courses);
  } catch (err) {
    console.error("Error fetching courses by name:", err);
    res.status(500).json({ message: "Server error while fetching courses by name" });
  }
};

exports.filterCourses = async (req, res) => {
  const { name, field, startDate, endDate } = req.query;
  let filter = {};

  if (name) {
    filter.title = { $regex: name, $options: "i" };
  }
  if (field) {
    filter.field = field;
  }
  if (startDate) {
    filter.startDate = { $gte: new Date(startDate) };
  }
  if (endDate) {
    filter.endDate = { $lte: new Date(endDate) };
  }

  try {
    const courses = await Course.find(filter);
    res.json(courses);
  } catch (err) {
    console.error("Error filtering courses:", err);
    res.status(500).json({ message: "Server error during filtering" });
  }
};

exports.getEnrolledCourses = async (req, res) => {
  const { id: studentId } = req.params;

  try {
    const enrollments = await Enrollment.find({ student: studentId }).populate("course");
    const courses = enrollments.map((enrollment) => enrollment.course);
    res.json(courses);
  } catch (err) {
    console.error("Error fetching enrolled courses:", err);
    res.status(500).json({ message: "Server error while fetching enrolled courses" });
  }
};

exports.getCoursesStudentNotEnrolled = async (req, res) => {
  const { id: studentId } = req.params;

  try {
    const enrollments = await Enrollment.find({ student: studentId }).select('course');
    const enrolledCourseIds = enrollments.map((enrollment) => enrollment.course._id ?? enrollment.course);

    const unenrolledCourses = await Course.find({ _id: { $nin: enrolledCourseIds } });

    res.json(unenrolledCourses);
  } catch (err) {
    console.error("Error fetching unenrolled courses:", err);
    res.status(500).json({ message: "Server error while fetching unenrolled courses" });
  }
};

exports.getCoursesByNameStudentNotEnrolled = async (req, res) => {
  const name = req.params.name;
  const studentId = req.params.id;
  const regex = new RegExp(name, "i");

  try {  
    const enrollments = await Enrollment.find({ student: studentId }).select('course');
    const enrolledCourseIds = enrollments.map((enrollment) => 
      typeof enrollment.course === 'object' ? enrollment.course._id : enrollment.course
    );

    const filteredCourses = await Course.find({
      _id: { $nin: enrolledCourseIds },
      title: regex
    });

    res.json(filteredCourses);
  } catch (err) {
    console.error("Error fetching courses by name:", err);
    res.status(500).json({ message: "Server error while fetching courses by name" });
  }
};

exports.filterCoursesStudentNotEnrolled = async (req, res) => {
  const studentId = req.params.id;
  const { name, field, startDate, endDate } = req.query;

  let filter = {};

  if (name) {
    filter.title = { $regex: name, $options: "i" };
  }
  if (field) {
    filter.field = field;
  }
  if (startDate) {
    filter.startDate = { ...filter.startDate, $gte: new Date(startDate) };
  }
  if (endDate) {
    filter.endDate = { ...filter.endDate, $lte: new Date(endDate) };
  }

  try {
    const enrollments = await Enrollment.find({ student: studentId }).select('course');
    const enrolledCourseIds = enrollments.map((enrollment) => 
      typeof enrollment.course === 'object' ? enrollment.course._id : enrollment.course
    );

    filter._id = { $nin: enrolledCourseIds };

    const courses = await Course.find(filter);
    res.json(courses);
  } catch (err) {
    console.error("Error filtering courses:", err);
    res.status(500).json({ message: "Server error during filtering" });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const existingCourse = await Course.findOne({
      _id: req.params.id,
      createdBy: req.user.id,
    });

    if (!existingCourse) {
      return res.status(404).json({ message: "Course not found" });
    }

    const newCost = req.body.cost;

    if (typeof newCost === "number") {
      if (newCost < existingCourse.cost) {
        req.body.isOffer = true;
      } else if (newCost > existingCourse.cost) {
        req.body.isOffer = false;
      }
    }

    req.body.oldCost = existingCourse.cost;

    const updatedCourse = await Course.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.id },
      req.body,
      { new: true }
    );

    res.json(updatedCourse);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Server error while updating course" });
  }
};

exports.deleteCourse = async (req, res) => {
  await Course.findOneAndDelete({ _id: req.params.id, createdBy: req.user.id });
  res.json({ message: "Deleted" });
};

exports.getCoursesProfessorOwned = async (req, res) => {
  const { id: professorId } = req.params;

  try {
    const courses = await Course.find({ createdBy: professorId });

    if (!courses.length) {
      return res.status(404).json({ message: 'No courses found for this professor.' });
    }

    res.status(200).json(courses);
  } catch (error) {
    console.error('Error fetching professor courses:', error);
    res.status(500).json({ message: 'Server error while fetching courses.' });
  }
};

exports.getCoursesByNameProfessorOwned = async (req, res) => {
  const name = req.params.name;
  const professorId = req.params.id;
  const regex = new RegExp(name, "i");

  try {
    const filteredCourses = await Course.find({
      title: regex,
      createdBy: professorId
    });

    res.json(filteredCourses);
  } catch (err) {
    console.error("Error fetching professor-owned courses by name:", err);
    res.status(500).json({ message: "Server error while fetching courses by name" });
  }
};

exports.filterCoursesProfessorOwned = async (req, res) => {
  const professorId = req.params.id;
  const { name, field, startDate, endDate } = req.query;

  let filter = { createdBy: professorId };

  if (name) {
    filter.title = { $regex: name, $options: "i" };
  }
  if (field) {
    filter.field = field;
  }
  if (startDate) {
    filter.startDate = { ...filter.startDate, $gte: new Date(startDate) };
  }
  if (endDate) {
    filter.endDate = { ...filter.endDate, $lte: new Date(endDate) };
  }

  try {
    const courses = await Course.find(filter);
    res.json(courses);
  } catch (err) {
    console.error("Error filtering professor-owned courses:", err);
    res.status(500).json({ message: "Server error during filtering" });
  }
};
