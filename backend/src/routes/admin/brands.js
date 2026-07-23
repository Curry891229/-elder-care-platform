import { Router } from 'express';
import { query, run } from '../../db.js';
import { authMiddleware } from '../../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

router.get('/', (req, res) => {
  try {
    const data = query('SELECT * FROM brands ORDER BY id ASC');
    res.json({ data });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', (req, res) => {
  try {
    const { name, logo, description, website } = req.body;
    if (!name) return res.status(400).json({ error: '名称为必填' });
    run('INSERT INTO brands (name, logo, description, website) VALUES (?,?,?,?)', [name, logo || '', description || '', website || '']);
    const id = query('SELECT MAX(id) as id FROM brands')[0]?.id;
    res.json({ success: true, id });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', (req, res) => {
  try {
    const { name, logo, description, website } = req.body;
    run('UPDATE brands SET name=?, logo=?, description=?, website=? WHERE id=?', [name, logo, description, website, req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', (req, res) => {
  try {
    run('DELETE FROM brands WHERE id=?', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
