const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true,
    trim: true
  },
  description: { 
    type: String 
  },
  course: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Course', 
    required: true 
  },
  uploadedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Teacher', 
    required: true 
  },
  materialType: {
    type: String,
    enum: ['Lecture Notes', 'Slides', 'Video', 'Assignment', 'Reference Book', 'Lab Manual', 'Other'],
    default: 'Lecture Notes'
  },
  fileUrl: {
    type: String,
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number // in bytes
  },
  mimeType: {
    type: String
  },
  topic: {
    type: String
  },
  week: {
    type: Number
  },
  isPublished: { 
    type: Boolean, 
    default: true 
  },
  downloadCount: {
    type: Number,
    default: 0
  },
  viewCount: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

// Indexes
materialSchema.index({ course: 1, isPublished: 1 });
materialSchema.index({ uploadedBy: 1 });

const Material = mongoose.model('Material', materialSchema);
module.exports = { Material };
