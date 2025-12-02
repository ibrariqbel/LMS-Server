const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  courseCode: { 
    type: String, 
    required: true, 
    unique: true,
    uppercase: true,
    trim: true
  },
  courseName: { 
    type: String, 
    required: true,
    trim: true
  },
  department: { 
    type: String, 
    required: true 
  },
  semester: { 
    type: Number, 
    required: true,
    min: 1,
    max: 8
  },
  credits: { 
    type: Number, 
    required: true,
    min: 1,
    max: 6
  },
  description: { 
    type: String 
  },
  syllabus: { 
    type: String 
  },
  prerequisites: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Course' 
  }],
  teacher: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Teacher' 
  },
  coordinator: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Coordinator' 
  },
  maxStudents: { 
    type: Number, 
    default: 60 
  },
  enrolledStudents: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Student' 
  }],
  isActive: { 
    type: Boolean, 
    default: true 
  },
  academicYear: { 
    type: String,
    required: true
  }
}, { timestamps: true });

// Index for faster queries
courseSchema.index({ courseCode: 1 });
courseSchema.index({ department: 1, semester: 1 });

const Course = mongoose.model('Course', courseSchema);
module.exports = { Course };
