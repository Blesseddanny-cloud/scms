const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const createCsvWriter = require('csv-writer').createObjectCsvStringifier;

exports.summary = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCourses = await Course.countDocuments();
    const totalEnrollments = await Enrollment.countDocuments({});
    const completed = await Enrollment.countDocuments({ completed: true });
    res.json({ totalUsers, totalCourses, totalEnrollments, completed });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.exportEnrollments = async (req, res) => {
  try {
    const rows = await Enrollment.find().populate('student', 'name email').populate('course', 'title');
    const csvStringifier = createCsvWriter({ header: [{id:'student', title:'Student'},{id:'email', title:'Email'},{id:'course', title:'Course'},{id:'progress', title:'Progress'},{id:'completed', title:'Completed'}] });
    const records = rows.map(r=>({ student: r.student.name, email: r.student.email, course: r.course.title, progress: r.progress, completed: r.completed }));
    res.setHeader('Content-Type','text/csv');
    res.setHeader('Content-Disposition','attachment; filename="enrollments.csv"');
    res.send(csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
