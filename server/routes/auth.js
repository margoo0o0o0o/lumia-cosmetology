import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { rateLimit } from 'express-rate-limit';
import { query } from '../db.js';
import { CLIENT_COLUMNS, clearAuthCookie, loadClient, setAuthCookie } from '../auth.js';
import { wrap } from '../http.js';
import { parseLogin, parseRegister } from '../validation.js';

const router = Router();

const BCRYPT_ROUNDS = 10;

// чтобы по времени ответа нельзя было понять, зарегистрирован ли такой email
const DUMMY_HASH = bcrypt.hashSync('lumia-dummy-password', BCRYPT_ROUNDS);

// защита от подбора паролей и массовых регистраций
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Слишком много попыток. Попробуйте через несколько минут.' },
});

router.post(
  '/register',
  authLimiter,
  wrap(async (req, res) => {
    const { value, error } = parseRegister(req.body);
    if (error) return res.status(400).json({ error });

    const passwordHash = await bcrypt.hash(value.password, BCRYPT_ROUNDS);

    let client;
    try {
      const { rows } = await query(
        `INSERT INTO clients (name, phone, email, password_hash)
         VALUES ($1, $2, $3, $4)
         RETURNING ${CLIENT_COLUMNS}`,
        [value.name, value.phone, value.email, passwordHash],
      );
      client = rows[0];
    } catch (dbError) {
      // нарушение уникальности: такой email уже есть
      if (dbError.code === '23505') {
        return res.status(409).json({ error: 'Клиент с таким email уже зарегистрирован' });
      }
      throw dbError;
    }

    // после регистрации клиент сразу входит в кабинет
    setAuthCookie(res, client.id);
    res.status(201).json({ client });
  }),
);

router.post(
  '/login',
  authLimiter,
  wrap(async (req, res) => {
    const { value, error } = parseLogin(req.body);
    if (error) return res.status(400).json({ error });

    const { rows } = await query(
      `SELECT ${CLIENT_COLUMNS}, password_hash FROM clients WHERE lower(email) = $1`,
      [value.email],
    );
    const found = rows[0];

    const passwordOk = await bcrypt.compare(value.password, found ? found.password_hash : DUMMY_HASH);
    // одинаковый ответ и для неверного email, и для неверного пароля
    if (!found || !passwordOk) return res.status(401).json({ error: 'Неверный email или пароль' });

    setAuthCookie(res, found.id);
    // eslint-disable-next-line no-unused-vars
    const { password_hash, ...client } = found;
    res.json({ client });
  }),
);

router.post('/logout', (req, res) => {
  clearAuthCookie(res);
  res.status(204).end();
});

router.get(
  '/me',
  wrap(async (req, res) => {
    const client = await loadClient(req);
    res.json({ client });
  }),
);

export default router;
