import { Router } from 'express';
import { query, run } from '../../db.js';
import { authMiddleware } from '../../middleware/auth.js';

const router = Router();
router.use(authMiddleware);

router.get('/', (req, res) => {
  try {
    const data = query('SELECT * FROM courses ORDER BY id DESC');
    res.json({ data });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.post('/', (req, res) => {
  try {
    const { title, category, description, instructor, duration, lessons, students, cover_image } = req.body;
    if (!title) return res.status(400).json({ error: '标题为必填' });
    run('INSERT INTO courses (title, category, description, instructor, duration, lessons, students, cover_image) VALUES (?,?,?,?,?,?,?,?)',
      [title, category || '', description || '', instructor || '', duration || '', lessons || 0, students || 0, cover_image || '']);
    const id = query('SELECT MAX(id) as id FROM courses')[0]?.id;
    res.json({ success: true, id });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.put('/:id', (req, res) => {
  try {
    const { title, category, description, instructor, duration, lessons, students, cover_image } = req.body;
    run('UPDATE courses SET title=?, category=?, description=?, instructor=?, duration=?, lessons=?, students=?, cover_image=? WHERE id=?',
      [title, category, description, instructor, duration, lessons, students, cover_image, req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete('/:id', (req, res) => {
  try {
    run('DELETE FROM courses WHERE id=?', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
