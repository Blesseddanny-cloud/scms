const Message = require('../models/Message');

// Send a message
exports.sendMessage = async (req, res) => {
  try {
    const { to, subject, body } = req.body;

    const message = new Message({
      from: req.user._id,
      to,
      subject,
      body
    });

    await message.save();
    res.json(message);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// List messages for logged-in user
exports.listMessages = async (req, res) => {
  try {
    const messages = await Message.find({ to: req.user._id })
      .populate('from', 'name email');

    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
