import jwt from 'jsonwebtoken';

const SECRET = 'linkolder-admin-secret-2026';

export function generateToken(username) {
  return jwt.sign({ username, role: 'admin' }, SECRET, { expiresIn: '24h' });
}

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: '未授权' });
  }
  try {
    const token = header.split(' ')[1];
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'token无效或已过期' });
  }
}
