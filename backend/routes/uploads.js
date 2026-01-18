const express = require('express');
const router = express.Router();
const multer = require('multer');
const { authMiddleware } = require('../utils/auth');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, path.join(__dirname, '..', 'uploads')); },
  filename: function (req, file, cb) { cb(null, Date.now() + '-' + file.originalname); }
});
const upload = multer({ storage });

router.post('/material', authMiddleware, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file' });
  res.json({ url: '/uploads/' + path.basename(req.file.path), filename: req.file.originalname });
});

module.exports = router;
