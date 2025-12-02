const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true,
    trim: true
  },
  content: { 
    type: String, 
    required: true 
  },
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  authorRole: {
    type: String,
    enum: ['Teacher', 'Coordinator', 'HOD'],
    required: true
  },
  targetAudience: {
    type: String,
    enum: ['All', 'Department', 'Course', 'Semester', 'Students', 'Teachers'],
    default: 'All'
  },
  department: {
    type: String
  },
  course: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Course'
  },
  semester: {
    type: Number
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium'
  },
  attachments: [{
    fileName: String,
    fileUrl: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  isActive: { 
    type: Boolean, 
    default: true 
  },
  expiresAt: {
    type: Date
  },
  readBy: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    readAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

// Indexes
announcementSchema.index({ department: 1, isActive: 1 });
announcementSchema.index({ course: 1, isActive: 1 });
announcementSchema.index({ createdAt: -1 });

const Announcement = mongoose.model('Announcement', announcementSchema);
module.exports = { Announcement };
