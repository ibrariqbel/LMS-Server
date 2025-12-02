const jwt = require('jsonwebtoken');
const { User } = require('../Model/userModel');
const { messageHandler } = require('../Utils/messageHandler');

const SECRET_KEY = 'thisisarendeomekey'; // Should be in environment variables

// Verify JWT token
const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]; // Bearer <token>
    
    if (!token) {
      return messageHandler(res, 401, 'Authentication token required');
    }

    const decoded = jwt.verify(token, SECRET_KEY);
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return messageHandler(res, 401, 'Invalid token - User not found');
    }

    req.user = user; // Attach user to request
    req.userId = user._id;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return messageHandler(res, 401, 'Invalid token');
    }
    if (error.name === 'TokenExpiredError') {
      return messageHandler(res, 401, 'Token expired');
    }
    return messageHandler(res, 500, `Authentication error: ${error.message}`);
  }
};

// Role-based authorization
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return messageHandler(res, 401, 'Authentication required');
    }

    if (!allowedRoles.includes(req.user.role)) {
      return messageHandler(res, 403, `Access denied. Required role: ${allowedRoles.join(' or ')}`);
    }

    next();
  };
};

// Check if user is student
const isStudent = authorize('Student');

// Check if user is teacher
const isTeacher = authorize('Teacher');

// Check if user is coordinator
const isCoordinator = authorize('Coordinator');

// Check if user is HOD
const isHOD = authorize('HOD');

// Check if user is teacher or above
const isTeacherOrAbove = authorize('Teacher', 'Coordinator', 'HOD');

// Check if user is coordinator or above
const isCoordinatorOrAbove = authorize('Coordinator', 'HOD');

module.exports = {
  authenticate,
  authorize,
  isStudent,
  isTeacher,
  isCoordinator,
  isHOD,
  isTeacherOrAbove,
  isCoordinatorOrAbove
};
