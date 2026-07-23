import { Router } from 'express';
import { query, get } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const { city, type, page = 1, limit = 12 } = req.query;
    let where = 'WHERE 1=1';
    const params = [];
    if (city) { where += ' AND city LIKE ?'; params.push(`%${city}%`); }
    if (type) { where += ' AND type = ?'; params.push(type); }
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const total = query(`SELECT COUNT(*) as total FROM nursing_homes ${where}`, params)[0]?.total || 0;
    const homes = query(`SELECT * FROM nursing_homes ${where} ORDER BY id DESC LIMIT ? OFFSET ?`, [...params, parseInt(limit), offset]);
    res.json({ data: homes, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/:id', (req, res) => {
  try {
    const home = get('SELECT * FROM nursing_homes WHERE id = ?', [req.params.id]);
    if (!home) return res.status(404).json({ error: '未找到' });
    res.json({ data: home });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
