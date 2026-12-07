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
    "coach": "Carlos Arroyo",
    "url": "https://www.youtube.com/watch?v=uerZcYcCIJc"
  },
  {
    "sport": "Soccer",
    "category": "Drill",
    "title": "Passing under pressure",
    "duration": "11:45",
    "coach": "Viktor Sokolov",
    "url": "https://www.youtube.com/watch?v=TX8W9OGzntk"
  },
  {
    "sport": "Soccer",
    "category": "Gym",
    "title": "Leg strength for kickers",
    "duration": "9:40",
    "coach": "Carlos Arroyo",
    "url": "https://www.youtube.com/watch?v=PSA0AqgVNqI"
  },
  {
    "sport": "Basketball",
    "category": "Drill",
    "title": "Ball handling basics",
    "duration": "7:50",
    "coach": "Viktor Sokolov",
    "url": "https://www.youtube.com/watch?v=ArdPvMnpz3E"
  },
  {
    "sport": "Basketball",
    "category": "Drill",
    "title": "Shooting form",
    "duration": "10:05",
    "coach": "Dian Pratama",
    "url": "https://www.youtube.com/watch?v=UcnB9e5O5NY"
  },
  {
    "sport": "Basketball",
    "category": "Gym",
    "title": "Vertical jump power",
    "duration": "12:15",
    "coach": "Dian Pratama",
    "url": "https://www.youtube.com/watch?v=DkD9J4-Zqo0"
  },
  {
    "sport": "Rugby",
    "category": "Drill",
    "title": "Scrum technique",
    "duration": "13:30",
    "coach": "Carlos Arroyo",
    "url": "https://www.youtube.com/watch?v=ZbLMidXiQQY"
  },
  {
    "sport": "Rugby",
    "category": "Gym",
    "title": "Squat for contact power",
    "duration": "10:15",
    "coach": "Carlos Arroyo",
    "url": "https://www.youtube.com/watch?v=82zK1n6Xsig"
  },
  {
    "sport": "Rugby",
    "category": "Calisthenics",
    "title": "Neck and core stability",
    "duration": "8:10",
    "coach": "Lena Park",
    "url": "https://www.youtube.com/watch?v=AglkiBOgO1Y"
  },
  {
    "sport": "Running",
    "category": "Drill",
    "title": "Sprint start mechanics",
    "duration": "6:10",
    "coach": "Dian Pratama",
    "url": "https://www.youtube.com/watch?v=-X02vndU8wc"
  },
  {
    "sport": "Running",
    "category": "Calisthenics",
    "title": "Single-leg balance",
    "duration": "7:20",
    "coach": "Lena Park",
    "url": "https://www.youtube.com/watch?v=59cpbpOgjnI"
  },
  {
    "sport": "Running",
    "category": "Gym",
    "title": "Hip strength for runners",
    "duration": "11:00",
    "coach": "Lena Park",
    "url": "https://www.youtube.com/watch?v=nr4ntQJd0aE"
  },
  {
    "sport": "Volleyball",
    "category": "Drill",
    "title": "Serve and spike timing",
    "duration": "9:15",
    "coach": "Viktor Sokolov",
    "url": "https://www.youtube.com/watch?v=7qRzBXGvezQ"
  },
  {
    "sport": "Volleyball",
    "category": "Calisthenics",
    "title": "Shoulder stability",
    "duration": "6:45",
    "coach": "Lena Park",
    "url": "https://www.youtube.com/watch?v=psO0YFyGGRg"
  },
  {
    "sport": "Volleyball",
    "category": "Gym",
    "title": "Landing and plyometrics",
    "duration": "8:30",
    "coach": "Dian Pratama",
    "url": "https://www.youtube.com/watch?v=cNII1KpDdf0"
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
