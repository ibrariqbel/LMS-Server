const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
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
  section: {
    type: String
  },
  academicYear: {
    type: String,
    required: true
  },
  schedule: [{
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      required: true
    },
    slots: [{
      startTime: { type: String, required: true }, // Format: "09:00"
      endTime: { type: String, required: true },   // Format: "10:00"
      course: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Course' 
      },
      teacher: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Teacher' 
      },
      room: String,
      classType: {
        type: String,
        enum: ['Lecture', 'Lab', 'Tutorial', 'Practical'],
        default: 'Lecture'
      }
    }]
  }],
  isActive: { 
    type: Boolean, 
    default: true 
  },
  createdBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  }
}, { timestamps: true });

// Compound index
timetableSchema.index({ department: 1, semester: 1, section: 1, academicYear: 1 });

const Timetable = mongoose.model('Timetable', timetableSchema);
module.exports = { Timetable };
