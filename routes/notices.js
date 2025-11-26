const express = require('express');
const router = express.Router();

// Mock notices data
const notices = [
  {
    title: "Hackathon 2025",
    date: "2025-02-14",
    venue: "Computer Lab Hall",
    description: "Join the annual coding challenge and showcase your innovation skills!"
  },
  {
    title: "Cultural Fest", 
    date: "2025-03-05",
    venue: "Open Auditorium",
    description: "Experience vibrant performances by students across departments."
  },
  {
    title: "Sports Meet",
    date: "2025-04-10",
    venue: "College Ground",
    description: "Be part of inter-department sports competitions and cheer your teams!"
  }
];

// GET /api/notices
router.get('/', (req, res) => {
  res.json(notices);
});

module.exports = router;