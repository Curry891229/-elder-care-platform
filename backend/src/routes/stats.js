import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const stats = query('SELECT * FROM stats');
    res.json({ data: stats });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
