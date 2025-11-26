// require("dotenv").config();
// const mongoose = require("mongoose");
// const Event = require("./models/Event");

// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(async () => {
//     console.log("Connected. Seeding...");
//     await Event.deleteMany({});
//     const items = [
//       {
//         title: "Hackathon 2025",
//         description: "Annual coding challenge",
//         date: new Date("2025-02-14"),
//         venue: "Computer Lab Hall",
//         category: "hackathon",
//       },
//       {
//         title: "Cultural Fest",
//         description: "Cultural performances",
//         date: new Date("2025-03-05"),
//         venue: "Open Auditorium",
//         category: "cultural",
//       },
//       {
//         title: "Sports Meet",
//         description: "Inter-department sports day",
//         date: new Date("2025-04-10"),
//         venue: "College Ground",
//         category: "sports",
//       },
//     ];
//     await Event.insertMany(items);
//     console.log("Seed complete");
//     process.exit(0);
//   })
//   .catch((err) => {
//     console.error(err);
//     process.exit(1);
//   });

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Admin = require('./models/Admin');

const MONGO_URI = process.env.MONGO_URI;

async function createDefaultAdmin() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for seeding...');

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ email: 'admin@easeevent.com' });
        
        if (existingAdmin) {
            console.log('✅ Default admin already exists');
            process.exit(0);
        }

        // Create default admin
        const passwordHash = await bcrypt.hash('admin123', 10);
        const admin = new Admin({
            name: 'System Administrator',
            email: 'admin@easeevent.com',
            passwordHash: passwordHash
        });

        await admin.save();
        console.log('✅ Default admin created successfully!');
        console.log('📧 Email: admin@easeevent.com');
        console.log('🔑 Password: admin123');
        
    } catch (error) {
        console.error('❌ Error creating default admin:', error);
    } finally {
        await mongoose.connection.close();
        process.exit(0);
    }
}

createDefaultAdmin();