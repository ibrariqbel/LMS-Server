const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  assignment: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Assignment', 
    required: true 
  },
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Student', 
    required: true 
  },
  submittedAt: { 
    type: Date, 
    default: Date.now 
  },
  content: { 
    type: String 
  },
  attachments: [{
    fileName: String,
    fileUrl: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  status: {
    type: String,
    enum: ['Submitted', 'Late', 'Graded', 'Resubmit'],
    default: 'Submitted'
  },
  marksObtained: { 
    type: Number,
    min: 0
  },
  feedback: { 
    type: String 
  },
  gradedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Teacher' 
  },
  gradedAt: { 
    type: Date 
  },
  isLateSubmission: { 
    type: Boolean, 
    default: false 
  }
}, { timestamps: true });

// Compound index to ensure one submission per student per assignment
submissionSchema.index({ assignment: 1, student: 1 }, { unique: true });
submissionSchema.index({ student: 1 });

const Submission = mongoose.model('Submission', submissionSchema);
module.exports = { Submission };
