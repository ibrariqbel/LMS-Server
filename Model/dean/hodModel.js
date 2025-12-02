const mongoose = require("mongoose");

const hodSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  department: { type: String, required: true },
  managedCoordinators: [{ type: mongoose.Schema.Types.ObjectId, ref: "Coordinator" }],
  managedCourses: [{ type: String }], // all courses in department
});

const HOD = mongoose.model("HOD", hodSchema);
module.exports = { HOD };
