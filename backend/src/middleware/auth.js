// middleware/auth.js
import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  // 🌿 Development bypass — no login required while you build the frontend
  if (process.env.NODE_ENV === 'development') {
    req.userId = 'demo-user-id';
    console.warn('⚠️  Auth bypass active (development mode)');
    return next();
  }

  // 🔒 Production logic — real authentication
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  try {
    const secret = process.env.JWT_SECRET || 'devsecret';
    const payload = jwt.verify(token, secret);
    req.userId = payload.uid;
    next();
  } catch (err) {
    console.error('JWT verification failed:', err.message);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

export function signToken(userId) {
  const secret = process.env.JWT_SECRET || 'devsecret';
  return jwt.sign({ uid: userId }, secret, { expiresIn: '7d' });
}
