const { Assignment } = require('../Model/assignmentModel');
const { Submission } = require('../Model/submissionModel');
const { Course } = require('../Model/courseModel');
const { Student } = require('../Model/studentModel');
const { messageHandler } = require('../Utils/messageHandler');

// Create assignment
const createAssignment = async (req, res) => {
  try {
    const { title, description, course, dueDate, totalMarks, assignmentType, instructions, allowLateSubmission, lateSubmissionPenalty } = req.body;
    const teacherId = req.params.teacherId;

    // Verify course exists
    const courseExists = await Course.findById(course);
    if (!courseExists) {
      return messageHandler(res, 404, 'Course not found');
    }

    const newAssignment = await Assignment.create({
      title,
      description,
      course,
      teacher: teacherId,
      dueDate,
      totalMarks,
      assignmentType,
      instructions,
      allowLateSubmission,
      lateSubmissionPenalty
    });

    const populatedAssignment = await Assignment.findById(newAssignment._id)
      .populate('course', 'courseCode courseName')
      .populate('teacher', 'employeeId');

    return messageHandler(res, 201, 'Assignment created successfully', populatedAssignment);
  } catch (error) {
    return messageHandler(res, 500, `Create Assignment Error: ${error.message}`);
  }
};

// Get all assignments
const getAllAssignments = async (req, res) => {
  try {
    const { course, teacher, isPublished } = req.query;
    
    const filter = {};
    if (course) filter.course = course;
    if (teacher) filter.teacher = teacher;
    if (isPublished !== undefined) filter.isPublished = isPublished === 'true';

    const assignments = await Assignment.find(filter)
      .populate('course', 'courseCode courseName')
      .populate('teacher', 'employeeId')
      .sort({ dueDate: -1 });

    return messageHandler(res, 200, 'Assignments fetched successfully', assignments);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Assignments Error: ${error.message}`);
  }
};

// Get assignment by ID
const getAssignmentById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const assignment = await Assignment.findById(id)
      .populate('course', 'courseCode courseName')
      .populate('teacher', 'employeeId');

    if (!assignment) {
      return messageHandler(res, 404, 'Assignment not found');
    }

    // Get submission count
    const submissionCount = await Submission.countDocuments({ assignment: id });
    const assignmentData = assignment.toObject();
    assignmentData.submissionCount = submissionCount;

    return messageHandler(res, 200, 'Assignment fetched successfully', assignmentData);
  } catch (error) {
    return messageHandler(res, 500, `Get Assignment Error: ${error.message}`);
  }
};

// Update assignment
const updateAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const assignment = await Assignment.findById(id);
    if (!assignment) {
      return messageHandler(res, 404, 'Assignment not found');
    }

    const updatedAssignment = await Assignment.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('course teacher');

    return messageHandler(res, 200, 'Assignment updated successfully', updatedAssignment);
  } catch (error) {
    return messageHandler(res, 500, `Update Assignment Error: ${error.message}`);
  }
};

// Delete assignment
const deleteAssignment = async (req, res) => {
  try {
    const { id } = req.params;

    const assignment = await Assignment.findByIdAndDelete(id);
    if (!assignment) {
      return messageHandler(res, 404, 'Assignment not found');
    }

    // Delete all submissions for this assignment
    await Submission.deleteMany({ assignment: id });

    return messageHandler(res, 200, 'Assignment and related submissions deleted successfully');
  } catch (error) {
    return messageHandler(res, 500, `Delete Assignment Error: ${error.message}`);
  }
};

// Publish/Unpublish assignment
const togglePublishAssignment = async (req, res) => {
  try {
    const { id } = req.params;

    const assignment = await Assignment.findById(id);
    if (!assignment) {
      return messageHandler(res, 404, 'Assignment not found');
    }

    assignment.isPublished = !assignment.isPublished;
    await assignment.save();

    return messageHandler(res, 200, `Assignment ${assignment.isPublished ? 'published' : 'unpublished'} successfully`, assignment);
  } catch (error) {
    return messageHandler(res, 500, `Toggle Publish Error: ${error.message}`);
  }
};

// Get assignments by course
const getAssignmentsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    
    const assignments = await Assignment.find({ course: courseId, isPublished: true })
      .populate('teacher', 'employeeId')
      .sort({ dueDate: -1 });

    return messageHandler(res, 200, 'Course assignments fetched successfully', assignments);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Course Assignments Error: ${error.message}`);
  }
};

// Get assignments by teacher
const getAssignmentsByTeacher = async (req, res) => {
  try {
    const { teacherId } = req.params;
    
    const assignments = await Assignment.find({ teacher: teacherId })
      .populate('course', 'courseCode courseName')
      .sort({ dueDate: -1 });

    return messageHandler(res, 200, 'Teacher assignments fetched successfully', assignments);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Teacher Assignments Error: ${error.message}`);
  }
};

// Get assignment submissions
const getAssignmentSubmissions = async (req, res) => {
  try {
    const { id } = req.params;
    
    const assignment = await Assignment.findById(id);
    if (!assignment) {
      return messageHandler(res, 404, 'Assignment not found');
    }

    const submissions = await Submission.find({ assignment: id })
      .populate('student', 'rollNo')
      .populate({
        path: 'student',
        populate: { path: 'user', select: 'username email' }
      })
      .sort({ submittedAt: -1 });

    return messageHandler(res, 200, 'Assignment submissions fetched successfully', submissions);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Submissions Error: ${error.message}`);
  }
};

module.exports = {
  createAssignment,
  getAllAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  togglePublishAssignment,
  getAssignmentsByCourse,
  getAssignmentsByTeacher,
  getAssignmentSubmissions
};
