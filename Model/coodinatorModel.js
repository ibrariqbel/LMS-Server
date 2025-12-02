const mongoose = require("mongoose");

const coordinatorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  department: { type: String, required: true },
  managedTeachers: [{ type: mongoose.Schema.Types.ObjectId, ref: "Teacher" }],
  managedCourses: [{ type: String }], // course codes
});

const Coordinator = mongoose.model("Coordinator", coordinatorSchema);
module.exports = { Coordinator };
