// require('dotenv').config();
// const express = require('express');
// const path = require('path');
// const cors = require('cors');
// const mongoose = require('mongoose');

// const adminRoutes = require('./routes/admin');
// const authRoutes = require('./routes/auth');
// const eventRoutes = require('./routes/events');
// const participantRoutes = require('./routes/participants');


// const app = express();
// app.use(cors());
// app.use(express.json());

// // Connect DB
// const MONGO_URI = process.env.MONGO_URI;
// mongoose.connect(MONGO_URI)
//   .then(() => console.log('✅ MongoDB connected'))
//   .catch(err => {
//     console.error('❌ MongoDB connection error:', err.message);
//     process.exit(1);
//   });

// // API Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/events', eventRoutes);
// app.use('/api/participants', participantRoutes);
// app.use('/api/notices', noticeRoutes);
// app.use('/api/stats', statsRoutes);
// app.use('/api/admin', adminRoutes);

// // Mock notices API
// app.get("/api/notices", (req, res) => {
//   const notices = [
//     {
//       title: "Hackathon 2025",
//       date: "2025-02-14",
//       venue: "Computer Lab Hall",
//       description: "Join the annual coding challenge and showcase your innovation skills!"
//     },
//     {
//       title: "Cultural Fest", 
//       date: "2025-03-05",
//       venue: "Open Auditorium",
//       description: "Experience vibrant performances by students across departments."
//     }
//   ];
//   res.json(notices);
// });

// // Mock stats API
// app.get("/api/stats/dashboard", (req, res) => {
//   res.json({
//     totalParticipants: 156,
//     totalEvents: 8,
//     totalNotices: 12
//   });
// });

// // Serve static files from public directory
// app.use(express.static(path.join(__dirname, 'public')));

// // Serve specific folders
// app.use('/css', express.static(path.join(__dirname, 'public', 'css')));
// app.use('/js', express.static(path.join(__dirname, 'public', 'js')));
// app.use('/photos', express.static(path.join(__dirname, 'public', 'photos'))); // Add this line

// // Specific routes for your main pages
// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'html', 'index.html'));
// });

// app.get('/admin', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'html', 'admin.html'));
// });

// // Error handler
// app.use((err, req, res, next) => {
//   console.error(err);
//   res.status(500).json({ error: 'Server error' });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const participantRoutes = require('./routes/participants');
// Remove noticeRoutes and statsRoutes for now

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
const MONGO_URI = process.env.MONGO_URI;
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

// API Routes (only use routes that exist)
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/participants', participantRoutes);
// Remove the lines for noticeRoutes and statsRoutes

// Mock APIs for frontend
app.get("/api/notices", (req, res) => {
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
    }
  ];
  res.json(notices);
});

app.get("/api/stats/dashboard", (req, res) => {
  res.json({
    totalParticipants: 156,
    totalEvents: 8,
    totalNotices: 12,
    eventStats: [
      { _id: 'hackathon', count: 35 },
      { _id: 'cultural', count: 156 }
    ],
    recentActivity: [
      { type: 'registration', message: 'New participant registered for Hackathon', time: '2 minutes ago' }
    ]
  });
});

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve specific folders
app.use('/css', express.static(path.join(__dirname, 'public', 'css')));
app.use('/js', express.static(path.join(__dirname, 'public', 'js')));
app.use('/photos', express.static(path.join(__dirname, 'public', 'photos')));

// Specific routes for your main pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'html', 'admin.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));