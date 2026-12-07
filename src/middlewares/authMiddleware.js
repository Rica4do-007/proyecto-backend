const jwt = require('jsonwebtoken');

// Protects private routes. Expects the header: Authorization: Bearer <token>
module.exports = (req, res, next) => {
  const authHeader = req.header('Authorization');

  // Missing or malformed token -> 401 (unauthenticated)
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access denied, no token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // { id, iat, exp }
    next();
  } catch (error) {
    // Invalid or expired token -> 401
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};
