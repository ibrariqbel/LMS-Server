const express = require('express');
const cors = require('cors');
const { connDb } = require('./Database/connec');
const routes = require('./routes/index');

const app = express();

// Database connection
connDb();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'LMS API Server',
    version: '1.0.0',
    status: 'Running',
    endpoints: {
      users: '/api/user',
      students: '/api/student',
      teachers: '/api/teacher',
      courses: '/api/course',
      assignments: '/api/assignment',
      submissions: '/api/submission',
      attendance: '/api/attendance',
      enrollments: '/api/enrollment'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: 'Endpoint not found',
    path: req.path
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

const PORT = process.env.PORT || 2000;

app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
  console.log(`📍 API Base URL: http://localhost:${PORT}/api`);
});
