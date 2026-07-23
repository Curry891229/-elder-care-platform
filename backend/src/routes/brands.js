import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const brands = query('SELECT * FROM brands');
    res.json({ data: brands });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
