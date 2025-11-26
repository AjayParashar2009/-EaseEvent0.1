// const mongoose = require("mongoose");

// const participantSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   course: { type: String },
//   semester: { type: String },
//   mainEvent: { type: String, required: true },
//   subEvent: { type: String },
//   customEvent: { type: String },
//   email: { type: String, required: true },
//   phone: { type: String },
//   createdAt: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model("Participant", participantSchema);


const mongoose = require("mongoose");

const participantSchema = new mongoose.Schema({
  // Updated for group participation
  participationType: { type: String, enum: ['solo', 'group'], required: true },
  groupSize: { type: Number, default: 1 },
  studentNames: [{ type: String }], // Array for multiple names
  name: { type: String }, // Keep for backward compatibility
  
  course: { type: String, required: true },
  semester: { type: String, required: true },
  mainEvent: { type: String, required: true },
  subEvent: { type: String },
  customEvent: { type: String },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Participant", participantSchema);