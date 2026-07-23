import { Router } from 'express';
import { query, get, run } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const { category, page = 1, limit = 12 } = req.query;
    let where = 'WHERE 1=1';
    const params = [];
    if (category) { where += ' AND category = ?'; params.push(category); }
    const offset = (parseInt(page) - 1) * parseInt(limit);
    const total = query(`SELECT COUNT(*) as total FROM articles ${where}`, params)[0]?.total || 0;
    const articles = query(`SELECT id, title, summary, category, author, cover_image, published_at, views FROM articles ${where} ORDER BY published_at DESC LIMIT ? OFFSET ?`, [...params, parseInt(limit), offset]);
    res.json({ data: articles, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/:id', (req, res) => {
  try {
    const article = get('SELECT * FROM articles WHERE id = ?', [req.params.id]);
    if (!article) return res.status(404).json({ error: '未找到' });
    run('UPDATE articles SET views = views + 1 WHERE id = ?', [req.params.id]);
    res.json({ data: article });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
