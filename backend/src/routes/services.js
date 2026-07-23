import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const { category } = req.query;
    let where = 'WHERE 1=1';
    const params = [];
    if (category) { where += ' AND category = ?'; params.push(category); }
    const services = query(`SELECT * FROM services ${where} ORDER BY id ASC`, params);
    res.json({ data: services });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
