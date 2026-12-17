import { Router } from 'express';
import { query } from '../db.js';
import { requireClient } from '../auth.js';
import { wrap } from '../http.js';
import { parseBooking, todayInMinsk } from '../validation.js';

const router = Router();

// поля записи в том виде, в каком их ждёт фронтенд
export const BOOKING_COLUMNS = `
  id,
  client_name AS client,
  phone,
  service,
  to_char(booking_date, 'YYYY-MM-DD') AS date,
  slot AS time,
  comment,
  status
`;

// записи вошедшего клиента: ближайшие сверху
router.get(
  '/my',
  requireClient,
  wrap(async (req, res) => {
    const { rows } = await query(
      `SELECT ${BOOKING_COLUMNS} FROM bookings WHERE client_id = $1 ORDER BY booking_date DESC, slot DESC`,
      [req.client.id],
    );
    res.json(rows);
  }),
);

router.post(
  '/',
  requireClient,
  wrap(async (req, res) => {
    const { value, error } = parseBooking(req.body, {
      today: todayInMinsk(),
      defaults: { name: req.client.name, phone: req.client.phone },
    });
    if (error) return res.status(400).json({ error });

    try {
      const { rows } = await query(
        `INSERT INTO bookings (client_id, client_name, phone, service, booking_date, slot, comment)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING ${BOOKING_COLUMNS}`,
        [req.client.id, value.name, value.phone, value.service, value.date, value.slot, value.comment],
      );
      res.status(201).json(rows[0]);
    } catch (dbError) {
      // сработал уникальный индекс: у клиента уже есть запись на это время
      if (dbError.code === '23505') {
        return res.status(409).json({ error: 'У вас уже есть запись на это время' });
      }
      throw dbError;
    }
  }),
);

export default router;
