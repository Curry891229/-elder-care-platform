import { Router } from 'express';
import { query, get } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const { category, type, page = 1, limit = 20 } = req.query;
    let results = [];

    if (type === 'course') {
      let sql = 'SELECT id, title as name, description, category, instructor as seller, duration as spec, students as sales, cover_image as image, 0 as price_num FROM courses WHERE 1=1';
      const params = [];
      if (category) { sql += ' AND category = ?'; params.push(category); }
      sql += ' ORDER BY students DESC';
      results = query(sql, params).map(r => ({ ...r, type: 'course', price: '免费' }));
    } else {
      let sql = 'SELECT id, name, description, category, provider as seller, price, image FROM services WHERE 1=1';
      const params = [];
      if (category) { sql += ' AND category = ?'; params.push(category); }
      sql += ' ORDER BY id ASC';
      results = query(sql, params).map(r => ({ ...r, type: 'service' }));
    }

    const offset = (parseInt(page) - 1) * parseInt(limit);
    const paged = results.slice(offset, offset + parseInt(limit));
    res.json({ data: paged, total: results.length, page: parseInt(page), limit: parseInt(limit) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/categories', (req, res) => {
  try {
    const services = query('SELECT DISTINCT category FROM services ORDER BY category');
    const courses = query('SELECT DISTINCT category FROM courses ORDER BY category');
    res.json({ data: {
      service: services.map(s => s.category),
      course: courses.map(c => c.category)
    }});
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
