const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Add this import
const Participant = require('../models/Participant');
const { body, validationResult } = require('express-validator');

// POST /api/participants (public) - submit registration
router.post('/', [
  body('email').isEmail(),
  body('mainEvent').notEmpty(),
  body('course').notEmpty(),
  body('semester').notEmpty(),
  body('phone').notEmpty()
], async (req, res) => {
  // ... your existing registration code ...
});

// GET /api/participants (admin only) - ADD auth MIDDLEWARE
router.get('/', auth, async (req, res) => {
  try {
    const list = await Participant.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error("Error fetching participants:", err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET /api/participants/stats (admin only) - ADD auth MIDDLEWARE
router.get('/stats', auth, async (req, res) => {
  try {
    const stats = await Participant.aggregate([
      {
        $group: {
          _id: '$mainEvent',
          count: { $sum: 1 }
        }
      }
    ]);
    res.json(stats);
  } catch (err) {
    console.error("Error fetching stats:", err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// DELETE /api/participants/:id (admin only) - ADD auth MIDDLEWARE
router.delete('/:id', auth, async (req, res) => {
  try {
    const p = await Participant.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ msg: 'Not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    console.error("Error deleting participant:", err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;