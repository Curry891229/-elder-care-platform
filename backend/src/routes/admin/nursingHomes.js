import { Router } from 'express';
import { query, get, run } from '../../db.js';
import { authMiddleware } from '../../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

router.get('/', (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const total = query('SELECT COUNT(*) as total FROM nursing_homes')[0]?.total || 0;
    const data = query('SELECT * FROM nursing_homes ORDER BY id DESC LIMIT ? OFFSET ?', [parseInt(limit), offset]);
    res.json({ data, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', (req, res) => {
  try {
    const { name, city, district, address, price_range, beds, type, nature, description, features, phone, rating } = req.body;
    if (!name || !city) return res.status(400).json({ error: '名称和城市为必填' });
    const r = run('INSERT INTO nursing_homes (name, city, district, address, price_range, beds, type, nature, description, features, phone, rating) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
      [name, city, district || '', address || '', price_range || '', beds || 0, type || '', nature || '', description || '', features || '', phone || '', rating || 4.5]);
    const id = query('SELECT MAX(id) as id FROM nursing_homes')[0]?.id;
    res.json({ success: true, id });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', (req, res) => {
  try {
    const { name, city, district, address, price_range, beds, type, nature, description, features, phone, rating } = req.body;
    run('UPDATE nursing_homes SET name=?, city=?, district=?, address=?, price_range=?, beds=?, type=?, nature=?, description=?, features=?, phone=?, rating=? WHERE id=?',
      [name, city, district, address, price_range, beds, type, nature, description, features, phone, rating, req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', (req, res) => {
  try {
    run('DELETE FROM nursing_homes WHERE id=?', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
