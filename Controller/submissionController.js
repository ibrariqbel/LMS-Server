const { Submission } = require('../Model/submissionModel');
const { Assignment } = require('../Model/assignmentModel');
const { Student } = require('../Model/studentModel');
const { messageHandler } = require('../Utils/messageHandler');

// Submit assignment
const submitAssignment = async (req, res) => {
  try {
    const { assignmentId, studentId } = req.params;
    const { content } = req.body;

    // Check if assignment exists
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return messageHandler(res, 404, 'Assignment not found');
    }

    // Check if student exists
    const student = await Student.findById(studentId);
    if (!student) {
      return messageHandler(res, 404, 'Student not found');
    }

    // Check if already submitted
    const existingSubmission = await Submission.findOne({ assignment: assignmentId, student: studentId });
    if (existingSubmission) {
      return messageHandler(res, 400, 'Assignment already submitted. Use update endpoint to modify.');
    }

    // Check if late submission
    const currentDate = new Date();
    const dueDate = new Date(assignment.dueDate);
    const isLate = currentDate > dueDate;

    if (isLate && !assignment.allowLateSubmission) {
      return messageHandler(res, 400, 'Late submissions are not allowed for this assignment');
    }

    const newSubmission = await Submission.create({
      assignment: assignmentId,
      student: studentId,
      content,
      status: isLate ? 'Late' : 'Submitted',
      isLateSubmission: isLate
    });

    const populatedSubmission = await Submission.findById(newSubmission._id)
      .populate('assignment', 'title dueDate totalMarks')
      .populate('student', 'rollNo');

    return messageHandler(res, 201, 'Assignment submitted successfully', populatedSubmission);
  } catch (error) {
    return messageHandler(res, 500, `Submit Assignment Error: ${error.message}`);
  }
};

// Update submission (before grading)
const updateSubmission = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    const submission = await Submission.findById(id);
    if (!submission) {
      return messageHandler(res, 404, 'Submission not found');
    }

    if (submission.status === 'Graded') {
      return messageHandler(res, 400, 'Cannot update graded submission');
    }

    submission.content = content || submission.content;
    submission.submittedAt = new Date();
    await submission.save();

    const updatedSubmission = await Submission.findById(id)
      .populate('assignment', 'title dueDate totalMarks')
      .populate('student', 'rollNo');

    return messageHandler(res, 200, 'Submission updated successfully', updatedSubmission);
  } catch (error) {
    return messageHandler(res, 500, `Update Submission Error: ${error.message}`);
  }
};

// Grade submission
const gradeSubmission = async (req, res) => {
  try {
    const { id } = req.params;
    const { marksObtained, feedback, teacherId } = req.body;

    const submission = await Submission.findById(id).populate('assignment');
    if (!submission) {
      return messageHandler(res, 404, 'Submission not found');
    }

    if (marksObtained > submission.assignment.totalMarks) {
      return messageHandler(res, 400, `Marks cannot exceed total marks (${submission.assignment.totalMarks})`);
    }

    submission.marksObtained = marksObtained;
    submission.feedback = feedback;
    submission.status = 'Graded';
    submission.gradedBy = teacherId;
    submission.gradedAt = new Date();
    await submission.save();

    const gradedSubmission = await Submission.findById(id)
      .populate('assignment', 'title totalMarks')
      .populate('student', 'rollNo')
      .populate('gradedBy', 'employeeId');

    return messageHandler(res, 200, 'Submission graded successfully', gradedSubmission);
  } catch (error) {
    return messageHandler(res, 500, `Grade Submission Error: ${error.message}`);
  }
};

// Get submission by ID
const getSubmissionById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const submission = await Submission.findById(id)
      .populate('assignment', 'title description dueDate totalMarks')
      .populate('student', 'rollNo')
      .populate({
        path: 'student',
        populate: { path: 'user', select: 'username email' }
      })
      .populate('gradedBy', 'employeeId');

    if (!submission) {
      return messageHandler(res, 404, 'Submission not found');
    }

    return messageHandler(res, 200, 'Submission fetched successfully', submission);
  } catch (error) {
    return messageHandler(res, 500, `Get Submission Error: ${error.message}`);
  }
};

// Get student submissions
const getStudentSubmissions = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const submissions = await Submission.find({ student: studentId })
      .populate('assignment', 'title dueDate totalMarks course')
      .populate({
        path: 'assignment',
        populate: { path: 'course', select: 'courseCode courseName' }
      })
      .sort({ submittedAt: -1 });

    return messageHandler(res, 200, 'Student submissions fetched successfully', submissions);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Student Submissions Error: ${error.message}`);
  }
};

// Delete submission
const deleteSubmission = async (req, res) => {
  try {
    const { id } = req.params;

    const submission = await Submission.findById(id);
    if (!submission) {
      return messageHandler(res, 404, 'Submission not found');
    }

    if (submission.status === 'Graded') {
      return messageHandler(res, 400, 'Cannot delete graded submission');
    }

    await Submission.findByIdAndDelete(id);
    return messageHandler(res, 200, 'Submission deleted successfully');
  } catch (error) {
    return messageHandler(res, 500, `Delete Submission Error: ${error.message}`);
  }
};

// Get pending submissions for grading
const getPendingSubmissions = async (req, res) => {
  try {
    const { teacherId } = req.params;
    
    const submissions = await Submission.find({ 
      status: { $in: ['Submitted', 'Late'] }
    })
      .populate({
        path: 'assignment',
        match: { teacher: teacherId },
        select: 'title dueDate totalMarks course'
      })
      .populate('student', 'rollNo')
      .populate({
        path: 'student',
        populate: { path: 'user', select: 'username email' }
      })
      .sort({ submittedAt: 1 });

    // Filter out submissions where assignment is null (not matching teacher)
    const filteredSubmissions = submissions.filter(sub => sub.assignment !== null);

    return messageHandler(res, 200, 'Pending submissions fetched successfully', filteredSubmissions);
  } catch (error) {
    return messageHandler(res, 500, `Fetch Pending Submissions Error: ${error.message}`);
  }
};

module.exports = {
  submitAssignment,
  updateSubmission,
  gradeSubmission,
  getSubmissionById,
  getStudentSubmissions,
  deleteSubmission,
  getPendingSubmissions
};
