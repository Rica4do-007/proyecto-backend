const express = require('express');
const router = express.Router();
const authControllers = require('../controllers/authControllers');
const auth = require('../middlewares/authMiddleware');

// Public
router.post('/register', authControllers.registerUser); // POST /app/auth/register
router.post('/login', authControllers.login);            // POST /app/auth/login

// Protected (require a token)
router.get('/me', auth, authControllers.getMe);           // GET    /app/auth/me
router.put('/me', auth, authControllers.updateMe);        // PUT    /app/auth/me
router.delete('/me', auth, authControllers.deleteMe);     // DELETE /app/auth/me

module.exports = router;
