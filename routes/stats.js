const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Participant = require('../models/Participant');
const Event = require('../models/Event');
const Notice = require('../models/Notice');

// GET /api/stats/dashboard (admin only)
router.get('/dashboard', auth, async (req, res) => {
  try {
    const totalParticipants = await Participant.countDocuments();
    const totalEvents = await Event.countDocuments();
    const totalNotices = await Notice.countDocuments();
    
    // Event-wise participant counts
    const eventStats = await Participant.aggregate([
      {
        $group: {
          _id: '$mainEvent',
          count: { $sum: 1 }
        }
      }
    ]);

    // Recent activity (last 10 participants)
    const recentParticipants = await Participant.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select('name studentNames course mainEvent createdAt');

    res.json({
      totalParticipants,
      totalEvents,
      totalNotices,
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
    console.error('Error fetching stats:', err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;