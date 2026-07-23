import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { generateToken } from '../../middleware/auth.js';

const router = Router();

const ADMIN_USER = 'admin';
const ADMIN_PASS_HASH = bcrypt.hashSync('admin123', 10);

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: '请输入用户名和密码' });
  if (username !== ADMIN_USER || !bcrypt.compareSync(password, ADMIN_PASS_HASH)) {
    return res.status(401).json({ error: '用户名或密码错误' });
  }
  const token = generateToken(username);
  res.json({ token, user: { username } });
});

export default router;
