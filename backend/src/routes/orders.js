import { Router } from 'express';
import { query, run, get } from '../db.js';

const router = Router();

router.post('/', (req, res) => {
  try {
    const { items, total, name, phone, address, note } = req.body;
    if (!items || items.length === 0) return res.status(400).json({ error: '订单为空' });
    const orderNo = 'LO' + Date.now() + Math.random().toString(36).substring(2, 6).toUpperCase();
    run(`INSERT INTO orders (order_no, items, total, name, phone, address, note, status)
      VALUES (?,?,?,?,?,?,?,?)`,
      [orderNo, JSON.stringify(items), total, name || '', phone || '', address || '', note || '', 'pending']);
    const id = query('SELECT MAX(id) as id FROM orders')[0]?.id;
    res.json({ success: true, id, order_no: orderNo });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/', (req, res) => {
  try {
    const orders = query('SELECT * FROM orders ORDER BY id DESC LIMIT 50');
    const parsed = orders.map(o => ({ ...o, items: JSON.parse(o.items || '[]') }));
    res.json({ data: parsed });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

router.get('/:id', (req, res) => {
  try {
    const order = get('SELECT * FROM orders WHERE id = ?', [req.params.id]);
    if (!order) return res.status(404).json({ error: '未找到' });
    order.items = JSON.parse(order.items || '[]');
    res.json({ data: order });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;
