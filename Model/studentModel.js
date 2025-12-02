const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rollNo: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  semester: { type: Number, required: true },
  section: { type: String },
  attendance: [
    {
      subject: String,
      percentage: Number,
    },
  ],
  marks: [
    {
      subject: String,
      totalMarks: Number,
      obtainedMarks: Number,
    },
  ],
  assignments: [
    {
      title: String,
      dueDate: Date,
      status: { type: String, enum: ['pending', 'submitted'], default: 'pending' },
    },
  ],
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);
module.exports = { Student };
