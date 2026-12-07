// Llena la colección de videos. Uso:  npm run seed
// (borra los videos existentes y vuelve a insertarlos)
require('dotenv').config();
const mongoose = require('mongoose');
const Video = require('../src/models/videos');

const videos = [
  {
    "sport": "Soccer",
    "category": "Drill",
    "title": "Cone ladder footwork",
    "duration": "8:24",
    "coach": "Carlos Arroyo"
  },
  {
    "sport": "Soccer",
    "category": "Drill",
    "title": "Passing under pressure",
    "duration": "11:45",
    "coach": "Viktor Sokolov"
  },
  {
    "sport": "Soccer",
    "category": "Gym",
    "title": "Leg strength for kickers",
    "duration": "9:40",
    "coach": "Carlos Arroyo"
  },
  {
    "sport": "Basketball",
    "category": "Drill",
    "title": "Ball handling basics",
    "duration": "7:50",
    "coach": "Viktor Sokolov"
  },
  {
    "sport": "Basketball",
    "category": "Drill",
    "title": "Shooting form",
    "duration": "10:05",
    "coach": "Dian Pratama"
  },
  {
    "sport": "Basketball",
    "category": "Gym",
    "title": "Vertical jump power",
    "duration": "12:15",
    "coach": "Dian Pratama"
  },
  {
    "sport": "Rugby",
    "category": "Drill",
    "title": "Scrum technique",
    "duration": "13:30",
    "coach": "Carlos Arroyo"
  },
  {
    "sport": "Rugby",
    "category": "Gym",
    "title": "Squat for contact power",
    "duration": "10:15",
    "coach": "Carlos Arroyo"
  },
  {
    "sport": "Rugby",
    "category": "Calisthenics",
    "title": "Neck and core stability",
    "duration": "8:10",
    "coach": "Lena Park"
  },
  {
    "sport": "Running",
    "category": "Drill",
    "title": "Sprint start mechanics",
    "duration": "6:10",
    "coach": "Dian Pratama"
  },
  {
    "sport": "Running",
    "category": "Calisthenics",
    "title": "Single-leg balance",
    "duration": "7:20",
    "coach": "Lena Park"
  },
  {
    "sport": "Running",
    "category": "Gym",
    "title": "Hip strength for runners",
    "duration": "11:00",
    "coach": "Lena Park"
  },
  {
    "sport": "Volleyball",
    "category": "Drill",
    "title": "Serve and spike timing",
    "duration": "9:15",
    "coach": "Viktor Sokolov"
  },
  {
    "sport": "Volleyball",
    "category": "Calisthenics",
    "title": "Shoulder stability",
    "duration": "6:45",
    "coach": "Lena Park"
  },
  {
    "sport": "Volleyball",
    "category": "Gym",
    "title": "Landing and plyometrics",
    "duration": "8:30",
    "coach": "Dian Pratama"
  }
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Video.deleteMany({});
    await Video.insertMany(videos);
    console.log(`Seeded ${videos.length} videos`);
  } catch (e) {
    console.error('Seed failed:', e.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
