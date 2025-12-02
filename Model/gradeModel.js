const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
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
  enrollment: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Enrollment', 
    required: true 
  },
  academicYear: {
    type: String,
    required: true
  },
  semester: {
    type: Number,
    required: true
  },
  assessments: [{
    type: {
      type: String,
      enum: ['Quiz', 'Assignment', 'Midterm', 'Final', 'Project', 'Lab', 'Presentation'],
      required: true
    },
    name: String,
    maxMarks: { type: Number, required: true },
    marksObtained: { type: Number, required: true },
    weightage: { type: Number, default: 0 }, // percentage weightage
    date: Date,
    remarks: String
  }],
  internalMarks: {
    total: { type: Number, default: 0 },
    obtained: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 }
  },
  externalMarks: {
    total: { type: Number, default: 0 },
    obtained: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 }
  },
  totalMarks: {
    total: { type: Number, default: 0 },
    obtained: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 }
  },
  letterGrade: {
    type: String,
    enum: ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F', 'I', 'W', ''],
    default: ''
  },
  gradePoints: {
    type: Number,
    min: 0,
    max: 4,
    default: 0
  },
  status: {
    type: String,
    enum: ['In Progress', 'Completed', 'Failed'],
    default: 'In Progress'
  },
  remarks: String,
  gradedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Teacher' 
  },
  gradedAt: Date
}, { timestamps: true });

// Compound index
gradeSchema.index({ student: 1, course: 1 }, { unique: true });
gradeSchema.index({ student: 1, semester: 1 });

const Grade = mongoose.model('Grade', gradeSchema);
module.exports = { Grade };
