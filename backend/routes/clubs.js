const express = require('express');
const Club = require('../models/Club');
const Membership = require('../models/Membership');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all clubs
router.get('/', async (req, res) => {
  try {
    const clubs = await Club.find().populate('createdBy', 'name').populate('members', 'name');
    res.json(clubs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get club by id
router.get('/:id', async (req, res) => {
  try {
    const club = await Club.findById(req.params.id).populate('createdBy', 'name').populate('members', 'name');
    if (!club) return res.status(404).json({ message: 'Club not found' });
    res.json(club);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create club
router.post('/', auth, async (req, res) => {
  const { name, description, category } = req.body;
  try {
    const club = new Club({ name, description, category, createdBy: req.user.id, members: [req.user.id] });
    await club.save();
    // Create membership
    const membership = new Membership({ user: req.user.id, club: club._id });
    await membership.save();
    res.status(201).json(club);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Join club
router.post('/:id/join', auth, async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    if (!club) return res.status(404).json({ message: 'Club not found' });
    if (club.members.includes(req.user.id)) return res.status(400).json({ message: 'Already a member' });

    club.members.push(req.user.id);
    await club.save();

    const membership = new Membership({ user: req.user.id, club: req.params.id });
    await membership.save();

    res.json({ message: 'Joined club' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Leave club
router.post('/:id/leave', auth, async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    if (!club) return res.status(404).json({ message: 'Club not found' });

    club.members = club.members.filter(id => id.toString() !== req.user.id);
    await club.save();

    await Membership.findOneAndDelete({ user: req.user.id, club: req.params.id });

    res.json({ message: 'Left club' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;