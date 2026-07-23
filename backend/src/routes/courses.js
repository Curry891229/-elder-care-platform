import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const { category } = req.query;
    let where = 'WHERE 1=1';
    const params = [];
    if (category) { where += ' AND category = ?'; params.push(category); }
    const courses = query(`SELECT * FROM courses ${where} ORDER BY students DESC`, params);
    res.json({ data: courses });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
