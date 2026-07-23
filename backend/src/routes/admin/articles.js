import { Router } from 'express';
import { query, run } from '../../db.js';
import { authMiddleware } from '../../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

router.get('/', (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const total = query('SELECT COUNT(*) as total FROM articles')[0]?.total || 0;
    const data = query('SELECT id, title, summary, category, author, cover_image, published_at, views FROM articles ORDER BY id DESC LIMIT ? OFFSET ?', [parseInt(limit), offset]);
    res.json({ data, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', (req, res) => {
  try {
    const { title, summary, content, category, author, cover_image } = req.body;
    if (!title) return res.status(400).json({ error: '标题为必填' });
    run('INSERT INTO articles (title, summary, content, category, author, cover_image) VALUES (?,?,?,?,?,?)',
      [title, summary || '', content || '', category || '', author || '管理员', cover_image || '']);
    const id = query('SELECT MAX(id) as id FROM articles')[0]?.id;
    res.json({ success: true, id });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', (req, res) => {
  try {
    const { title, summary, content, category, author, cover_image } = req.body;
    run('UPDATE articles SET title=?, summary=?, content=?, category=?, author=?, cover_image=? WHERE id=?',
      [title, summary, content, category, author, cover_image, req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', (req, res) => {
  try {
    run('DELETE FROM articles WHERE id=?', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
