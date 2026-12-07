const Video = require('../models/videos');

// GET /app/videos?sport=Soccer&category=Drill (public)
exports.getVideos = async (req, res) => {
  try {
    const filter = {};
    if (req.query.sport) filter.sport = String(req.query.sport);
    if (req.query.category) filter.category = String(req.query.category);

    const videos = await Video.find(filter).sort({ sport: 1, category: 1, title: 1 });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: true, message: 'Error retrieving videos' });
  }
};
