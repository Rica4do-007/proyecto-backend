const express = require('express');
const router = express.Router();
const videosControllers = require('../controllers/videosControllers');

// The video library is public (read-only)
router.get('/', videosControllers.getVideos); // GET /app/videos

module.exports = router;
