const mongoose = require('mongoose');

// Video Library catalog. Populate it with: npm run seed
const VideoSchema = new mongoose.Schema({
  sport: {
    type: String,
    required: true,
    enum: ['Soccer', 'Basketball', 'Rugby', 'Running', 'Volleyball']
  },
  category: {
    type: String,
    required: true,
    enum: ['Drill', 'Calisthenics', 'Gym']
  },
  title:    { type: String, required: true, trim: true },
  duration: { type: String, required: true, match: /^\d{1,2}:\d{2}$/ }, // m:ss
  coach:    { type: String, required: true, trim: true },
  url:      { type: String, default: '' } // optional video link
}, { timestamps: true });

module.exports = mongoose.model('Videos', VideoSchema);
