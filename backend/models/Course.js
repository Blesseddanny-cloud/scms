const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  title: String,
  type: { type: String, enum: ['pdf', 'video', 'link'], default: 'pdf' },
  url: String
});

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  duration: String,
  level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
  category: String,
  materials: [materialSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Course', courseSchema);
