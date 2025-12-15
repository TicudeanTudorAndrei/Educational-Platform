const mongoose = require("mongoose");
const CourseSchema = new mongoose.Schema({
  title: String,
  description: String,
  field: {
    type: String,
    enum: ["Computer Science", "Mathematics", "Engineering", "Physics", "Arts"],
    default: "Computer Science",
  },
  startDate: Date,
  endDate: Date,
  sessions: Number,
  cost: Number,
  oldCost: Number,
  seats: Number,
  languages: [String],
  isOffer: Boolean,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

CourseSchema.post("findOneAndDelete", async function (doc) {
  if (doc) {
    const Enrollment = mongoose.model("Enrollment");
    await Enrollment.deleteMany({ course: doc._id });
  }
});

module.exports = mongoose.model("Course", CourseSchema);