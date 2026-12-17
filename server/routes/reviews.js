import { randomUUID } from 'node:crypto';
import { Router } from 'express';
import { query } from '../db.js';
import { requireClient } from '../auth.js';
import { wrap } from '../http.js';
import { parseReview, publicName } from '../validation.js';

const router = Router();

const MAX_PENDING_PER_CLIENT = 3;

// публичный список: только опубликованные отзывы, сначала новые
router.get(
  '/',
  wrap(async (req, res) => {
    const { rows } = await query(
      `SELECT r.id, r.name, r.meta, r.rating, r.text,
              r.service_id AS "serviceId",
              s.title AS "serviceTitle",
              s.category_id AS "serviceCategory",
              to_char(r.review_date, 'YYYY-MM-DD') AS date
       FROM reviews r
       LEFT JOIN services s ON s.id = r.service_id
       WHERE r.status = 'published'
       ORDER BY r.review_date DESC, r.created_at DESC`,
    );
    res.json(rows);
  }),
);

// новый отзыв от вошедшего клиента: всегда уходит на модерацию
router.post(
  '/',
  requireClient,
  wrap(async (req, res) => {
    const { value, error } = parseReview(req.body);
    if (error) return res.status(400).json({ error });

    const pending = await query(
      `SELECT count(*)::int AS count FROM reviews WHERE client_id = $1 AND status = 'pending'`,
      [req.client.id],
    );
    if (pending.rows[0].count >= MAX_PENDING_PER_CLIENT) {
      return res.status(400).json({ error: 'У вас уже есть отзывы на проверке. Дождитесь, пока их опубликуют.' });
    }

    try {
      const { rows } = await query(
        `INSERT INTO reviews (id, client_id, name, rating, text, service_id)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING id, status`,
        [`rev-${randomUUID().slice(0, 8)}`, req.client.id, publicName(req.client.name), value.rating, value.text, value.serviceId],
      );
      res.status(201).json(rows[0]);
    } catch (dbError) {
      // услуги с таким id нет
      if (dbError.code === '23503') return res.status(400).json({ error: 'Такой услуги не существует' });
      throw dbError;
    }
  }),
);

export default router;
