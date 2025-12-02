const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  course: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Course', 
    required: true 
  },
  teacher: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Teacher', 
    required: true 
  },
  date: { 
    type: Date, 
    required: true 
  },
  classType: {
    type: String,
    enum: ['Lecture', 'Lab', 'Tutorial', 'Practical'],
    default: 'Lecture'
  },
  duration: {
    type: Number, // in minutes
    default: 60
  },
  topic: {
    type: String
  },
  students: [{
    student: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'Student', 
      required: true 
    },
    status: {
      type: String,
      enum: ['Present', 'Absent', 'Late', 'Excused'],
      required: true
    },
    remarks: String
  }],
  markedAt: { 
    type: Date, 
    default: Date.now 
  }
}, { timestamps: true });

// Compound index to prevent duplicate attendance for same course and date
attendanceSchema.index({ course: 1, date: 1 }, { unique: true });
attendanceSchema.index({ teacher: 1, date: 1 });
attendanceSchema.index({ 'students.student': 1 });

const Attendance = mongoose.model('Attendance', attendanceSchema);
module.exports = { Attendance };
