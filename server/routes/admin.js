import { Router } from 'express';
import { query } from '../db.js';
import { requireAdmin } from '../auth.js';
import { wrap } from '../http.js';
import { parseBookingPatch, parseReviewPatch } from '../validation.js';
import { BOOKING_COLUMNS } from './bookings.js';

const router = Router();

// все маршруты этого файла доступны только администратору
router.use(requireAdmin);

const REVIEW_COLUMNS = `
  id,
  name,
  meta,
  rating,
  text,
  service_id AS "serviceId",
  status,
  to_char(review_date, 'YYYY-MM-DD') AS date
`;

// названия колонок берутся только из этого списка, а не из запроса: так нельзя подставить чужое имя поля
const REVIEW_PATCH_COLUMNS = { status: 'status', meta: 'meta', text: 'text', serviceId: 'service_id' };

/* отзывы: сначала те, что ждут проверки */

router.get(
  '/reviews',
  wrap(async (req, res) => {
    const { rows } = await query(
      `SELECT ${REVIEW_COLUMNS} FROM reviews
       ORDER BY (status = 'pending') DESC, review_date DESC, created_at DESC`,
    );
    res.json(rows);
  }),
);

router.patch(
  '/reviews/:id',
  wrap(async (req, res) => {
    const { value, error } = parseReviewPatch(req.body);
    if (error) return res.status(400).json({ error });

    const entries = Object.entries(value);
    const assignments = entries.map(([key], index) => `${REVIEW_PATCH_COLUMNS[key]} = $${index + 2}`);

    try {
      const { rows } = await query(
        `UPDATE reviews SET ${assignments.join(', ')} WHERE id = $1 RETURNING ${REVIEW_COLUMNS}`,
        [req.params.id, ...entries.map(([, fieldValue]) => fieldValue)],
      );
      if (rows.length === 0) return res.status(404).json({ error: 'Отзыв не найден' });
      res.json(rows[0]);
    } catch (dbError) {
      if (dbError.code === '23503') return res.status(400).json({ error: 'Такой услуги не существует' });
      throw dbError;
    }
  }),
);

router.delete(
  '/reviews/:id',
  wrap(async (req, res) => {
    const result = await query('DELETE FROM reviews WHERE id = $1', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Отзыв не найден' });
    res.status(204).end();
  }),
);

/* записи клиентов */

router.get(
  '/bookings',
  wrap(async (req, res) => {
    const { rows } = await query(
      `SELECT ${BOOKING_COLUMNS} FROM bookings ORDER BY (status = 'new') DESC, booking_date DESC, slot DESC`,
    );
    res.json(rows);
  }),
);

router.patch(
  '/bookings/:id',
  wrap(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(404).json({ error: 'Запись не найдена' });

    const { value, error } = parseBookingPatch(req.body);
    if (error) return res.status(400).json({ error });

    const { rows } = await query(
      `UPDATE bookings SET status = $2 WHERE id = $1 RETURNING ${BOOKING_COLUMNS}`,
      [id, value.status],
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Запись не найдена' });
    res.json(rows[0]);
  }),
);

export default router;
