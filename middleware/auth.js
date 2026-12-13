const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret';

/**
 * Verifies the Bearer JWT token from the Authorization header.
 */
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'ავტორიზაცია საჭიროა (JWT ტოკენი არ არის მოწოდებული)'
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'არასწორი ან ვადაგასული JWT ტოკენი'
    });
  }
};

module.exports = { authMiddleware, JWT_SECRET };
