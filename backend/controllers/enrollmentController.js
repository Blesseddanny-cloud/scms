const Enrollment = require('../models/Enrollment');
const PDFDocument = require('pdfkit');

exports.enroll = async (req, res) => {
  try {
    const { courseId } = req.body;
    const enrollment = new Enrollment({ student: req.user._id, course: courseId });
    await enrollment.save();
    res.json(enrollment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getProgress = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({ student: req.user._id, course: req.params.courseId });
    res.json(enrollment || {});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.generateCertificate = async (req, res) => {
  try {
    // Minimal PDF generation
    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=certificate.pdf');
    doc.fontSize(26).text('Certificate of Completion', { align: 'center' });
    doc.moveDown();
    doc.fontSize(16).text(`Awarded to ${req.user.name}`);
    doc.fontSize(12).text(`For completing course ${req.params.courseId}`);
    doc.end();
    doc.pipe(res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
