const express = require('express');
const router = express.Router();

// Import middleware
const { authenticate, isStudent, isTeacher, isCoordinator, isHOD, isTeacherOrAbove, isCoordinatorOrAbove } = require('../Middleware/authMiddleware');
const { validateRegistration, validateLogin, validateStudentCreation, validateObjectId, validateCourseCreation, validateAssignmentCreation, validateAttendanceMarking } = require('../Middleware/validationMiddleware');

// Import controllers
const { registerHandler, loginHandler, forgotPass, resetPassHandler, deleteUser } = require('../Controller/UserController');
const { createStudent, getAllStudents, getStudentById, deleteStudent, updateStudent } = require('../Controller/studentController');
const { createTeacher, getAllTeachers, getTeacherById, updateTeacher, deleteTeacher, getTeacherByUserId, getTeachersByDepartment, addCourseToTeacher, removeCourseFromTeacher } = require('../Controller/teacherController');
const { createCourse, getAllCourses, getCourseById, updateCourse, deleteCourse, assignTeacher, getCoursesByDepartment, getCoursesByTeacher } = require('../Controller/courseController');
const { createAssignment, getAllAssignments, getAssignmentById, updateAssignment, deleteAssignment, togglePublishAssignment, getAssignmentsByCourse, getAssignmentsByTeacher, getAssignmentSubmissions } = require('../Controller/assignmentController');
const { submitAssignment, updateSubmission, gradeSubmission, getSubmissionById, getStudentSubmissions, deleteSubmission, getPendingSubmissions } = require('../Controller/submissionController');
const { markAttendance, updateAttendance, getAttendanceById, getAttendanceByCourse, getAttendanceByStudent, getStudentAttendanceStats, deleteAttendance, getAttendanceByTeacher } = require('../Controller/attendanceController');
const { enrollStudent, getAllEnrollments, getEnrollmentById, getStudentEnrollments, getCourseEnrollments, updateEnrollment, dropEnrollment, deleteEnrollment } = require('../Controller/enrollmentController');

// ============================================
// USER ROUTES (Public)
// ============================================
router.post('/user/register', validateRegistration, registerHandler);
router.post('/user/login', validateLogin, loginHandler);
router.post('/user/forgot', forgotPass);
router.post('/user/password/reset/:userId', validateObjectId('userId'), resetPassHandler);

// USER ROUTES (Protected)
router.delete('/user/delete/:userId', authenticate, validateObjectId('userId'), deleteUser);

// ============================================
// STUDENT ROUTES
// ============================================
router.post('/student/create/:id', authenticate, isCoordinatorOrAbove, validateObjectId('id'), validateStudentCreation, createStudent);
router.get('/student/getall', authenticate, isTeacherOrAbove, getAllStudents);
router.get('/student/get/byid/:id', authenticate, validateObjectId('id'), getStudentById);
router.put('/student/update/:id', authenticate, isCoordinatorOrAbove, validateObjectId('id'), updateStudent);
router.delete('/student/delete/:id', authenticate, isCoordinatorOrAbove, validateObjectId('id'), deleteStudent);

// ============================================
// TEACHER ROUTES
// ============================================
router.post('/teacher/create/:id', authenticate, isCoordinatorOrAbove, validateObjectId('id'), createTeacher);
router.get('/teacher/getall', authenticate, isCoordinatorOrAbove, getAllTeachers);
router.get('/teacher/get/byid/:id', authenticate, validateObjectId('id'), getTeacherById);
router.get('/teacher/get/byuserid/:userId', authenticate, validateObjectId('userId'), getTeacherByUserId);
router.get('/teacher/department/:department', authenticate, isCoordinatorOrAbove, getTeachersByDepartment);
router.put('/teacher/update/:id', authenticate, isCoordinatorOrAbove, validateObjectId('id'), updateTeacher);
router.delete('/teacher/delete/:id', authenticate, isHOD, validateObjectId('id'), deleteTeacher);
router.post('/teacher/:id/add-course', authenticate, isCoordinatorOrAbove, validateObjectId('id'), addCourseToTeacher);
router.post('/teacher/:id/remove-course', authenticate, isCoordinatorOrAbove, validateObjectId('id'), removeCourseFromTeacher);

// ============================================
// COURSE ROUTES
// ============================================
router.post('/course/create', authenticate, isCoordinatorOrAbove, validateCourseCreation, createCourse);
router.get('/course/getall', authenticate, getAllCourses);
router.get('/course/get/byid/:id', authenticate, validateObjectId('id'), getCourseById);
router.get('/course/department/:department', authenticate, getCoursesByDepartment);
router.get('/course/teacher/:teacherId', authenticate, validateObjectId('teacherId'), getCoursesByTeacher);
router.put('/course/update/:id', authenticate, isCoordinatorOrAbove, validateObjectId('id'), updateCourse);
router.delete('/course/delete/:id', authenticate, isHOD, validateObjectId('id'), deleteCourse);
router.post('/course/:id/assign-teacher', authenticate, isCoordinatorOrAbove, validateObjectId('id'), assignTeacher);

// ============================================
// ASSIGNMENT ROUTES
// ============================================
router.post('/assignment/create/:teacherId', authenticate, isTeacher, validateObjectId('teacherId'), validateAssignmentCreation, createAssignment);
router.get('/assignment/getall', authenticate, getAllAssignments);
router.get('/assignment/get/byid/:id', authenticate, validateObjectId('id'), getAssignmentById);
router.get('/assignment/course/:courseId', authenticate, validateObjectId('courseId'), getAssignmentsByCourse);
router.get('/assignment/teacher/:teacherId', authenticate, validateObjectId('teacherId'), getAssignmentsByTeacher);
router.get('/assignment/:id/submissions', authenticate, isTeacher, validateObjectId('id'), getAssignmentSubmissions);
router.put('/assignment/update/:id', authenticate, isTeacher, validateObjectId('id'), updateAssignment);
router.delete('/assignment/delete/:id', authenticate, isTeacher, validateObjectId('id'), deleteAssignment);
router.patch('/assignment/:id/toggle-publish', authenticate, isTeacher, validateObjectId('id'), togglePublishAssignment);

// ============================================
// SUBMISSION ROUTES
// ============================================
router.post('/submission/submit/:assignmentId/:studentId', authenticate, isStudent, validateObjectId('assignmentId'), validateObjectId('studentId'), submitAssignment);
router.get('/submission/get/byid/:id', authenticate, validateObjectId('id'), getSubmissionById);
router.get('/submission/student/:studentId', authenticate, validateObjectId('studentId'), getStudentSubmissions);
router.get('/submission/pending/:teacherId', authenticate, isTeacher, validateObjectId('teacherId'), getPendingSubmissions);
router.put('/submission/update/:id', authenticate, isStudent, validateObjectId('id'), updateSubmission);
router.post('/submission/grade/:id', authenticate, isTeacher, validateObjectId('id'), gradeSubmission);
router.delete('/submission/delete/:id', authenticate, validateObjectId('id'), deleteSubmission);

// ============================================
// ATTENDANCE ROUTES
// ============================================
router.post('/attendance/mark', authenticate, isTeacher, validateAttendanceMarking, markAttendance);
router.get('/attendance/get/byid/:id', authenticate, validateObjectId('id'), getAttendanceById);
router.get('/attendance/course/:courseId', authenticate, validateObjectId('courseId'), getAttendanceByCourse);
router.get('/attendance/student/:studentId', authenticate, validateObjectId('studentId'), getAttendanceByStudent);
router.get('/attendance/student/:studentId/stats', authenticate, validateObjectId('studentId'), getStudentAttendanceStats);
router.get('/attendance/teacher/:teacherId', authenticate, isTeacher, validateObjectId('teacherId'), getAttendanceByTeacher);
router.put('/attendance/update/:id', authenticate, isTeacher, validateObjectId('id'), updateAttendance);
router.delete('/attendance/delete/:id', authenticate, isTeacher, validateObjectId('id'), deleteAttendance);

// ============================================
// ENROLLMENT ROUTES
// ============================================
router.post('/enrollment/enroll/:studentId/:courseId', authenticate, isCoordinatorOrAbove, validateObjectId('studentId'), validateObjectId('courseId'), enrollStudent);
router.get('/enrollment/getall', authenticate, isTeacherOrAbove, getAllEnrollments);
router.get('/enrollment/get/byid/:id', authenticate, validateObjectId('id'), getEnrollmentById);
router.get('/enrollment/student/:studentId', authenticate, validateObjectId('studentId'), getStudentEnrollments);
router.get('/enrollment/course/:courseId', authenticate, isTeacher, validateObjectId('courseId'), getCourseEnrollments);
router.put('/enrollment/update/:id', authenticate, isTeacher, validateObjectId('id'), updateEnrollment);
router.patch('/enrollment/drop/:id', authenticate, isCoordinatorOrAbove, validateObjectId('id'), dropEnrollment);
router.delete('/enrollment/delete/:id', authenticate, isCoordinatorOrAbove, validateObjectId('id'), deleteEnrollment);

module.exports = router;
