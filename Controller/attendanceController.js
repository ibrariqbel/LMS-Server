const { Attendance } = require('../Model/attendanceModel');
const { Course } = require('../Model/courseModel');
const { Student } = require('../Model/studentModel');
const { Enrollment } = require('../Model/enrollmentModel');
const { messageHandler } = require('../Utils/messageHandler');

// Mark attendance
const markAttendance = async (req, res) => {
  try {
    const { course, teacher, date, classType, duration, topic, students } = req.body;

    // Check if course exists
    const courseExists = await Course.findById(course);
    if (!courseExists) {
      return messageHandler(res, 404, 'Course not found');
    }

    // Check if attendance already marked for this course and date
    const existingAttendance = await Attendance.findOne({ course, date: new Date(date) });
    if (existingAttendance) {
      return messageHandler(res, 400, 'Attendance already marked for this date');
    }

    const newAttendance = await Attendance.create({
      course,
      teacher,
      date,
      classType,
      duration,
      topic,
      students
    });

    const populatedAttendance = await Attendance.findById(newAttendance._id)
      .populate('course', 'courseCode courseName')
      .populate('teacher', 'employeeId')
      .populate('students.student', 'rollNo');

    return messageHandler(res, 201, 'Attendance marked successfully', populatedAttendance);
  } catch (error) {
    return messageHandler(res, 500, `Mark Attendance Error: ${error.message}`);
  }
};

// Update attendance
const updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const { students, topic, classType } = req.body;

    const attendance = await Attendance.findById(id);
    if (!attendance) {
      return messageHandler(res, 404, 'Attendance record not found');
    }

    if (students) attendance.students = students;
    if (topic) attendance.topic = topic;
    if (classType) attendance.classType = classType;

    await attendance.save();

    const updatedAttendance = await Attendance.findById(id)
      .populate('course', 'courseCode courseName')
      .populate('students.student', 'rollNo');

    return messageHandler(res, 200, 'Attendance updated successfully', updatedAttendance);
  } catch (error) {
    return messageHandler(res, 500, `Update Attendance Error: ${error.message}`);
  }
};

// Get attendance by ID
const getAttendanceById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const attendance = await Attendance.findById(id)
      .populate('course', 'courseCode courseName')
      .populate('teacher', 'employeeId')
      .populate('students.student', 'rollNo')
      .populate({
        path: 'students.student',
        populate: { path: 'user', select: 'username email' }
      });

    if (!attendance) {
      return messageHandler(res, 404, 'Attendance record not found');
    }

    return messageHandler(res, 200, 'Attendance fetched successfully', attendance);
  } catch (error) {
    return messageHandler(res, 500, `Get Attendance Error: ${error.message}`);
  }
};

// Get attendance by course
const getAttendanceByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { startDate, endDate } = req.query;

    const filter = { course: courseId };
    if (startDate && endDate) {
      filter.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const attendanceRecords = await Attendance.find(filter)
      .populate('teacher', 'employeeId')
      .populate('students.student', 'rollNo')
      .sort({ date: -1 });

    return messageHandler(res, 200, 'Course attendance fetched successfully', attendanceRecords);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Course Attendance Error: ${error.message}`);
  }
};

// Get attendance by student
const getAttendanceByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { courseId } = req.query;

    const filter = { 'students.student': studentId };
    if (courseId) filter.course = courseId;

    const attendanceRecords = await Attendance.find(filter)
      .populate('course', 'courseCode courseName')
      .populate('teacher', 'employeeId')
      .sort({ date: -1 });

    // Extract student-specific attendance
    const studentAttendance = attendanceRecords.map(record => {
      const studentRecord = record.students.find(s => s.student.toString() === studentId);
      return {
        _id: record._id,
        course: record.course,
        date: record.date,
        classType: record.classType,
        topic: record.topic,
        status: studentRecord ? studentRecord.status : 'Unknown',
        remarks: studentRecord ? studentRecord.remarks : ''
      };
    });

    return messageHandler(res, 200, 'Student attendance fetched successfully', studentAttendance);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Student Attendance Error: ${error.message}`);
  }
};

// Get attendance statistics for student
const getStudentAttendanceStats = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { courseId } = req.query;

    const filter = { 'students.student': studentId };
    if (courseId) filter.course = courseId;

    const attendanceRecords = await Attendance.find(filter).populate('course', 'courseCode courseName');

    // Calculate statistics per course
    const courseStats = {};

    attendanceRecords.forEach(record => {
      const courseKey = record.course._id.toString();
      if (!courseStats[courseKey]) {
        courseStats[courseKey] = {
          course: record.course,
          totalClasses: 0,
          present: 0,
          absent: 0,
          late: 0,
          excused: 0
        };
      }

      const studentRecord = record.students.find(s => s.student.toString() === studentId);
      if (studentRecord) {
        courseStats[courseKey].totalClasses++;
        if (studentRecord.status === 'Present') courseStats[courseKey].present++;
        if (studentRecord.status === 'Absent') courseStats[courseKey].absent++;
        if (studentRecord.status === 'Late') courseStats[courseKey].late++;
        if (studentRecord.status === 'Excused') courseStats[courseKey].excused++;
      }
    });

    // Calculate percentages
    const stats = Object.values(courseStats).map(stat => ({
      ...stat,
      attendancePercentage: stat.totalClasses > 0 
        ? ((stat.present + stat.late) / stat.totalClasses * 100).toFixed(2)
        : 0
    }));

    return messageHandler(res, 200, 'Student attendance statistics fetched successfully', stats);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Attendance Stats Error: ${error.message}`);
  }
};

// Delete attendance record
const deleteAttendance = async (req, res) => {
  try {
    const { id } = req.params;

    const attendance = await Attendance.findByIdAndDelete(id);
    if (!attendance) {
      return messageHandler(res, 404, 'Attendance record not found');
    }

    return messageHandler(res, 200, 'Attendance record deleted successfully');
  } catch (error) {
    return messageHandler(res, 500, `Delete Attendance Error: ${error.message}`);
  }
};

// Get attendance by teacher
const getAttendanceByTeacher = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const { startDate, endDate } = req.query;

    const filter = { teacher: teacherId };
    if (startDate && endDate) {
      filter.date = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    const attendanceRecords = await Attendance.find(filter)
      .populate('course', 'courseCode courseName')
      .sort({ date: -1 });

    return messageHandler(res, 200, 'Teacher attendance records fetched successfully', attendanceRecords);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Teacher Attendance Error: ${error.message}`);
  }
};

module.exports = {
  markAttendance,
  updateAttendance,
  getAttendanceById,
  getAttendanceByCourse,
  getAttendanceByStudent,
  getStudentAttendanceStats,
  deleteAttendance,
  getAttendanceByTeacher
};
