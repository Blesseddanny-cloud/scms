const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve frontend static files at root and /frontend
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));
app.use('/frontend', express.static(frontendPath));

// Routes
const authRoutes = require('./routes/auth'); // make sure this exists or comment out
const courseRoutes = require('./routes/courses'); // same
const enrollmentRoutes = require('./routes/enrollments'); // same
const quizRoutes = require('./routes/quizzes'); // same
const messageRoutes = require('./routes/messages'); // FIXED

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/messages', messageRoutes);

const uploadRoutes = require('./routes/uploads'); // same
app.use('/api/uploads', uploadRoutes);

const analyticsRoutes = require('./routes/analytics'); // same
const adminRoutes = require('./routes/admin'); // same
app.use('/api/analytics', analyticsRoutes);
app.use('/api/admin', adminRoutes);

// Catch-all route for SPA frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/scms_db';

mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error', err);
    process.exit(1);
  });
