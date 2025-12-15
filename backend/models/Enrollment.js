const mongoose = require("mongoose");
const EnrollmentSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: { type: Date, default: Date.now },
  cost: Number
});
module.exports = mongoose.model("Enrollment", EnrollmentSchema);