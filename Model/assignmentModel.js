const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true,
    trim: true
  },
  description: { 
    type: String, 
    required: true 
  },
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
  dueDate: { 
    type: Date, 
    required: true 
  },
  totalMarks: { 
    type: Number, 
    required: true,
    min: 0
  },
  assignmentType: {
    type: String,
    enum: ['Quiz', 'Assignment', 'Project', 'Lab', 'Presentation'],
    default: 'Assignment'
  },
  instructions: { 
    type: String 
  },
  attachments: [{
    fileName: String,
    fileUrl: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  isPublished: { 
    type: Boolean, 
    default: false 
  },
  allowLateSubmission: { 
    type: Boolean, 
    default: false 
  },
  lateSubmissionPenalty: { 
    type: Number, 
    default: 0,
    min: 0,
    max: 100
  }
}, { timestamps: true });

// Index for faster queries
assignmentSchema.index({ course: 1, dueDate: 1 });
assignmentSchema.index({ teacher: 1 });

const Assignment = mongoose.model('Assignment', assignmentSchema);
module.exports = { Assignment };
