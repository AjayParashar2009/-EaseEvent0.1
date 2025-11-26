const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Participant = require('../models/Participant');
const Event = require('../models/Event');

// GET /api/admin/dashboard (admin only)
router.get('/dashboard', auth, async (req, res) => {
  try {
    const totalParticipants = await Participant.countDocuments();
    const totalEvents = await Event.countDocuments();
    
    // Get event-wise participant counts
    const eventStats = await Participant.aggregate([
      {
        $group: {
          _id: '$mainEvent',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get recent registrations
    const recentParticipants = await Participant.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name studentNames course mainEvent createdAt participationType');

    res.json({
      totalParticipants,
      totalEvents,
      eventStats,
      recentActivity: recentParticipants.map(p => ({
        type: 'registration',
        message: p.participationType === 'solo' 
          ? `New participant registered for ${p.mainEvent}`
          : `New group registered for ${p.mainEvent}`,
        time: p.createdAt
      }))
    });
  } catch (err) {
    console.error('Error fetching dashboard data:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;