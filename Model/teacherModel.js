const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  employeeId: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  courses: [{ type: String }], // course codes or IDs
  assignmentsCreated: [{
    course: String,
    title: String,
    dueDate: Date
  }],
});

const Teacher = mongoose.model("Teacher", teacherSchema);
module.exports = { Teacher };
