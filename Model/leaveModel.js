const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
  applicant: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  applicantRole: {
    type: String,
    enum: ['Student', 'Teacher'],
    required: true
  },
  leaveType: {
    type: String,
    enum: ['Sick Leave', 'Casual Leave', 'Medical Leave', 'Emergency Leave', 'Other'],
    required: true
  },
  startDate: { 
    type: Date, 
    required: true 
  },
  endDate: { 
    type: Date, 
    required: true 
  },
  numberOfDays: {
    type: Number,
    required: true
  },
  reason: { 
    type: String, 
    required: true 
  },
  attachments: [{
    fileName: String,
    fileUrl: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected', 'Cancelled'],
    default: 'Pending'
  },
  reviewedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  },
  reviewerRole: {
    type: String,
    enum: ['Teacher', 'Coordinator', 'HOD']
  },
  reviewedAt: {
    type: Date
  },
  reviewComments: {
    type: String
  },
  appliedAt: { 
    type: Date, 
    default: Date.now 
  }
}, { timestamps: true });

// Indexes
leaveSchema.index({ applicant: 1, status: 1 });
leaveSchema.index({ reviewedBy: 1, status: 1 });
leaveSchema.index({ startDate: 1, endDate: 1 });

const Leave = mongoose.model('Leave', leaveSchema);
module.exports = { Leave };
