const { Enrollment } = require('../Model/enrollmentModel');
const { Course } = require('../Model/courseModel');
const { Student } = require('../Model/studentModel');
const { Grade } = require('../Model/gradeModel');
const { messageHandler } = require('../Utils/messageHandler');

// Enroll student in course
const enrollStudent = async (req, res) => {
  try {
    const { studentId, courseId } = req.params;
    const { academicYear, semester } = req.body;

    // Check if student exists
    const student = await Student.findById(studentId);
    if (!student) {
      return messageHandler(res, 404, 'Student not found');
    }

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return messageHandler(res, 404, 'Course not found');
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({ student: studentId, course: courseId });
    if (existingEnrollment) {
      return messageHandler(res, 400, 'Student already enrolled in this course');
    }

    // Check course capacity
    if (course.enrolledStudents.length >= course.maxStudents) {
      return messageHandler(res, 400, 'Course is full');
    }

    // Create enrollment
    const newEnrollment = await Enrollment.create({
      student: studentId,
      course: courseId,
      academicYear,
      semester,
      status: 'Active'
    });

    // Add student to course
    course.enrolledStudents.push(studentId);
    await course.save();

    // Create grade record
    await Grade.create({
      student: studentId,
      course: courseId,
      enrollment: newEnrollment._id,
      academicYear,
      semester
    });

    const populatedEnrollment = await Enrollment.findById(newEnrollment._id)
      .populate('student', 'rollNo')
      .populate('course', 'courseCode courseName credits');

    return messageHandler(res, 201, 'Student enrolled successfully', populatedEnrollment);
  } catch (error) {
    return messageHandler(res, 500, `Enroll Student Error: ${error.message}`);
  }
};

// Get all enrollments
const getAllEnrollments = async (req, res) => {
  try {
    const { status, academicYear, semester } = req.query;
    
    const filter = {};
    if (status) filter.status = status;
    if (academicYear) filter.academicYear = academicYear;
    if (semester) filter.semester = parseInt(semester);

    const enrollments = await Enrollment.find(filter)
      .populate('student', 'rollNo')
      .populate({
        path: 'student',
        populate: { path: 'user', select: 'username email' }
      })
      .populate('course', 'courseCode courseName credits')
      .sort({ enrolledAt: -1 });

    return messageHandler(res, 200, 'Enrollments fetched successfully', enrollments);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Enrollments Error: ${error.message}`);
  }
};

// Get enrollment by ID
const getEnrollmentById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const enrollment = await Enrollment.findById(id)
      .populate('student', 'rollNo department semester')
      .populate({
        path: 'student',
        populate: { path: 'user', select: 'username email' }
      })
      .populate('course', 'courseCode courseName credits teacher');

    if (!enrollment) {
      return messageHandler(res, 404, 'Enrollment not found');
    }

    return messageHandler(res, 200, 'Enrollment fetched successfully', enrollment);
  } catch (error) {
    return messageHandler(res, 500, `Get Enrollment Error: ${error.message}`);
  }
};

// Get student enrollments
const getStudentEnrollments = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { status } = req.query;

    const filter = { student: studentId };
    if (status) filter.status = status;

    const enrollments = await Enrollment.find(filter)
      .populate('course', 'courseCode courseName credits teacher')
      .populate({
        path: 'course',
        populate: { path: 'teacher', select: 'employeeId' }
      })
      .sort({ enrolledAt: -1 });

    return messageHandler(res, 200, 'Student enrollments fetched successfully', enrollments);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Student Enrollments Error: ${error.message}`);
  }
};

// Get course enrollments
const getCourseEnrollments = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { status } = req.query;

    const filter = { course: courseId };
    if (status) filter.status = status;

    const enrollments = await Enrollment.find(filter)
      .populate('student', 'rollNo department semester')
      .populate({
        path: 'student',
        populate: { path: 'user', select: 'username email' }
      })
      .sort({ enrolledAt: -1 });

    return messageHandler(res, 200, 'Course enrollments fetched successfully', enrollments);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Course Enrollments Error: ${error.message}`);
  }
};

// Update enrollment
const updateEnrollment = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, grade, gradePoints, internalMarks, externalMarks, totalMarks, attendancePercentage } = req.body;

    const enrollment = await Enrollment.findById(id);
    if (!enrollment) {
      return messageHandler(res, 404, 'Enrollment not found');
    }

    if (status) enrollment.status = status;
    if (grade) enrollment.grade = grade;
    if (gradePoints !== undefined) enrollment.gradePoints = gradePoints;
    if (internalMarks !== undefined) enrollment.internalMarks = internalMarks;
    if (externalMarks !== undefined) enrollment.externalMarks = externalMarks;
    if (totalMarks !== undefined) enrollment.totalMarks = totalMarks;
    if (attendancePercentage !== undefined) enrollment.attendancePercentage = attendancePercentage;

    if (status === 'Dropped') enrollment.droppedAt = new Date();
    if (status === 'Completed') enrollment.completedAt = new Date();

    await enrollment.save();

    const updatedEnrollment = await Enrollment.findById(id)
      .populate('student', 'rollNo')
      .populate('course', 'courseCode courseName');

    return messageHandler(res, 200, 'Enrollment updated successfully', updatedEnrollment);
  } catch (error) {
    return messageHandler(res, 500, `Update Enrollment Error: ${error.message}`);
  }
};

// Drop enrollment
const dropEnrollment = async (req, res) => {
  try {
    const { id } = req.params;

    const enrollment = await Enrollment.findById(id);
    if (!enrollment) {
      return messageHandler(res, 404, 'Enrollment not found');
    }

    if (enrollment.status === 'Completed') {
      return messageHandler(res, 400, 'Cannot drop completed course');
    }

    enrollment.status = 'Dropped';
    enrollment.droppedAt = new Date();
    await enrollment.save();

    // Remove student from course
    await Course.findByIdAndUpdate(
      enrollment.course,
      { $pull: { enrolledStudents: enrollment.student } }
    );

    return messageHandler(res, 200, 'Enrollment dropped successfully', enrollment);
  } catch (error) {
    return messageHandler(res, 500, `Drop Enrollment Error: ${error.message}`);
  }
};

// Delete enrollment
const deleteEnrollment = async (req, res) => {
  try {
    const { id } = req.params;

    const enrollment = await Enrollment.findById(id);
    if (!enrollment) {
      return messageHandler(res, 404, 'Enrollment not found');
    }

    // Remove student from course
    await Course.findByIdAndUpdate(
      enrollment.course,
      { $pull: { enrolledStudents: enrollment.student } }
    );

    // Delete associated grade record
    await Grade.deleteOne({ enrollment: id });

    await Enrollment.findByIdAndDelete(id);

    return messageHandler(res, 200, 'Enrollment deleted successfully');
  } catch (error) {
    return messageHandler(res, 500, `Delete Enrollment Error: ${error.message}`);
  }
};

module.exports = {
  enrollStudent,
  getAllEnrollments,
  getEnrollmentById,
  getStudentEnrollments,
  getCourseEnrollments,
  updateEnrollment,
  dropEnrollment,
  deleteEnrollment
};
