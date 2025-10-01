const express = require('express');
const Message = require('../models/Message');
const auth = require('../middleware/auth');

const router = express.Router();

// Get messages for a club
router.get('/:clubId', auth, async (req, res) => {
  try {
    const messages = await Message.find({ club: req.params.clubId }).populate('sender', 'name').sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Send message
router.post('/:clubId', auth, async (req, res) => {
  const { content } = req.body;
  try {
    const message = new Message({ club: req.params.clubId, sender: req.user.id, content });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;