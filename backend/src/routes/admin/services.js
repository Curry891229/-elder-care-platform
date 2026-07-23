import { Router } from 'express';
import { query, run } from '../../db.js';
import { authMiddleware } from '../../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

router.get('/', (req, res) => {
  try {
    const data = query('SELECT * FROM services ORDER BY id ASC');
    res.json({ data });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', (req, res) => {
  try {
    const { name, category, description, price, image, provider } = req.body;
    if (!name || !category) return res.status(400).json({ error: '名称和分类为必填' });
    run('INSERT INTO services (name, category, description, price, image, provider) VALUES (?,?,?,?,?,?)',
      [name, category, description || '', price || '', image || '', provider || '']);
    const id = query('SELECT MAX(id) as id FROM services')[0]?.id;
    res.json({ success: true, id });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', (req, res) => {
  try {
    const { name, category, description, price, image, provider } = req.body;
    run('UPDATE services SET name=?, category=?, description=?, price=?, image=?, provider=? WHERE id=?',
      [name, category, description, price, image, provider, req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', (req, res) => {
  try {
    run('DELETE FROM services WHERE id=?', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
