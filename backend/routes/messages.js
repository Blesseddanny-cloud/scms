const express = require('express');
const router = express.Router();

// Example: GET all messages
router.get('/', (req, res) => {
  res.json({ message: "Messages route works!" });
});

// Example: POST a new message
router.post('/', (req, res) => {
  const { sender, content } = req.body;
  if (!sender || !content) {
    return res.status(400).json({ error: "Sender and content are required" });
  }
  // Normally you'd save to DB here
  res.status(201).json({ sender, content, createdAt: new Date() });
});

module.exports = router;
