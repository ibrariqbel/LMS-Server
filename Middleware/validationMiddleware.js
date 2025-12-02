const { messageHandler } = require('../Utils/messageHandler');

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate password strength
const isValidPassword = (password) => {
  // At least 6 characters
  return password && password.length >= 6;
};

// Validate registration input
const validateRegistration = (req, res, next) => {
  const { username, email, password, role } = req.body;

  if (!username || !email || !password || !role) {
    return messageHandler(res, 400, 'All fields are required: username, email, password, role');
  }

  if (username.trim().length < 3) {
    return messageHandler(res, 400, 'Username must be at least 3 characters long');
  }

  if (!isValidEmail(email)) {
    return messageHandler(res, 400, 'Invalid email format');
  }

  if (!isValidPassword(password)) {
    return messageHandler(res, 400, 'Password must be at least 6 characters long');
  }

  const validRoles = ['Student', 'Teacher', 'Coordinator', 'HOD'];
  if (!validRoles.includes(role)) {
    return messageHandler(res, 400, `Invalid role. Must be one of: ${validRoles.join(', ')}`);
  }

  next();
};

// Validate login input
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return messageHandler(res, 400, 'Email and password are required');
  }

  if (!isValidEmail(email)) {
    return messageHandler(res, 400, 'Invalid email format');
  }

  next();
};

// Validate student creation
const validateStudentCreation = (req, res, next) => {
  const { rollNo, department, semester, section } = req.body;

  if (!rollNo || !department || !semester) {
    return messageHandler(res, 400, 'Roll number, department, and semester are required');
  }

  if (typeof semester !== 'number' || semester < 1 || semester > 8) {
    return messageHandler(res, 400, 'Semester must be a number between 1 and 8');
  }

  next();
};

// Validate MongoDB ObjectId
const validateObjectId = (paramName = 'id') => {
  return (req, res, next) => {
    const id = req.params[paramName];
    const objectIdRegex = /^[0-9a-fA-F]{24}$/;

    if (!objectIdRegex.test(id)) {
      return messageHandler(res, 400, `Invalid ${paramName} format`);
    }

    next();
  };
};

// Validate course creation
const validateCourseCreation = (req, res, next) => {
  const { courseCode, courseName, department, credits, semester } = req.body;

  if (!courseCode || !courseName || !department || !credits || !semester) {
    return messageHandler(res, 400, 'Course code, name, department, credits, and semester are required');
  }

  if (typeof credits !== 'number' || credits < 1 || credits > 6) {
    return messageHandler(res, 400, 'Credits must be a number between 1 and 6');
  }

  next();
};

// Validate assignment creation
const validateAssignmentCreation = (req, res, next) => {
  const { title, description, course, dueDate, totalMarks } = req.body;

  if (!title || !description || !course || !dueDate || !totalMarks) {
    return messageHandler(res, 400, 'Title, description, course, due date, and total marks are required');
  }

  if (typeof totalMarks !== 'number' || totalMarks <= 0) {
    return messageHandler(res, 400, 'Total marks must be a positive number');
  }

  const dueDateObj = new Date(dueDate);
  if (isNaN(dueDateObj.getTime())) {
    return messageHandler(res, 400, 'Invalid due date format');
  }

  next();
};

// Validate attendance marking
const validateAttendanceMarking = (req, res, next) => {
  const { course, date, students } = req.body;

  if (!course || !date || !students || !Array.isArray(students)) {
    return messageHandler(res, 400, 'Course, date, and students array are required');
  }

  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return messageHandler(res, 400, 'Invalid date format');
  }

  next();
};

module.exports = {
  validateRegistration,
  validateLogin,
  validateStudentCreation,
  validateObjectId,
  validateCourseCreation,
  validateAssignmentCreation,
  validateAttendanceMarking,
  isValidEmail,
  isValidPassword
};
