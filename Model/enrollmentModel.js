const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Student', 
    required: true 
  },
  course: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Course', 
    required: true 
  },
  enrolledAt: { 
    type: Date, 
    default: Date.now 
  },
  status: {
    type: String,
    enum: ['Active', 'Dropped', 'Completed', 'Failed'],
    default: 'Active'
  },
  academicYear: {
    type: String,
    required: true
  },
  semester: {
    type: Number,
    required: true
  },
  grade: {
    type: String,
    enum: ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F', 'I', 'W', ''],
    default: ''
  },
  gradePoints: {
    type: Number,
    min: 0,
    max: 4
  },
  internalMarks: {
    type: Number,
    default: 0,
    min: 0
  },
  externalMarks: {
    type: Number,
    default: 0,
    min: 0
  },
  totalMarks: {
    type: Number,
    default: 0,
    min: 0
  },
  attendancePercentage: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  droppedAt: {
    type: Date
  },
  completedAt: {
    type: Date
  }
}, { timestamps: true });

// Compound index to ensure one enrollment per student per course
enrollmentSchema.index({ student: 1, course: 1 }, { unique: true });
enrollmentSchema.index({ student: 1, status: 1 });
enrollmentSchema.index({ course: 1, status: 1 });

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);
module.exports = { Enrollment };
