const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");
const mongoose = require("mongoose");

exports.enroll = async (req, res) => {
  const course = await Course.findById(req.body.courseId);
  if (!course || course.seats <= 0)
    return res.status(400).json({ message: "Course not available" });

  const enrollment = new Enrollment({
    course: course._id,
    student: req.user.id,
    cost: course.cost
  });
  await enrollment.save();
  course.seats -= 1;
  await course.save();
  res.status(201).json(enrollment);
};

exports.getEnrollmentsByCourse = async (req, res) => {
  try {
    const courseId = new mongoose.Types.ObjectId(req.params.courseId);

    const enrollments = await Enrollment.find({ course: courseId }).populate("student", "username email");
    res.json(enrollments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

exports.getStatistics = async (req, res) => {
  try {
    const stats = await Enrollment.aggregate([
      {
        $lookup: {
          from: "courses",
          localField: "course",
          foreignField: "_id",
          as: "course"
        }
      },
      { $unwind: "$course" },
      {
        $match: {
          "course.createdBy": new mongoose.Types.ObjectId(req.user.id)
        }
      },
      {
        $group: {
          _id: { month: { $month: "$date" } },
          totalStudents: { $sum: 1 }
        }
      },
      {
        $sort: { "_id.month": 1 }
      }
    ]);

    res.json(stats);
  } catch (err) {
    console.error("Error in getStatistics:", err);
    res.status(500).json({ message: "Server error" });
  }
};