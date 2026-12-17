import jwt from 'jsonwebtoken';
import { query } from './db.js';
import { wrap } from './http.js';

const COOKIE_NAME = 'lumia_token';
const TOKEN_DAYS = 7;

const isProduction = process.env.NODE_ENV === 'production';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: isProduction,
  path: '/',
};

export function assertAuthConfig() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    console.error('Не задан JWT_SECRET (нужна случайная строка от 32 символов) в server/.env.');
    console.error('Сгенерировать: node -e "console.log(require(\'crypto\').randomBytes(48).toString(\'hex\'))"');
    process.exit(1);
  }
}

export function setAuthCookie(res, clientId) {
  const token = jwt.sign({ sub: String(clientId) }, process.env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: `${TOKEN_DAYS}d`,
  });
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: TOKEN_DAYS * 24 * 60 * 60 * 1000 });
}

export function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, cookieOptions);
}

export const CLIENT_COLUMNS = 'id, name, phone, email, is_admin AS "isAdmin"';

export async function loadClient(req) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return null;

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return null;
  }

  const id = Number(payload.sub);
  if (!Number.isInteger(id)) return null;

  const { rows } = await query(`SELECT ${CLIENT_COLUMNS} FROM clients WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

// защищённые маршруты клиента: без входа ответ 401
export const requireClient = wrap(async (req, res, next) => {
  const client = await loadClient(req);
  if (!client) return res.status(401).json({ error: 'Войдите в личный кабинет' });
  req.client = client;
  next();
});

// маршруты админ-панели: нужен вход и права администратора
export const requireAdmin = wrap(async (req, res, next) => {
  const client = await loadClient(req);
  if (!client) return res.status(401).json({ error: 'Войдите как администратор' });
  if (!client.isAdmin) return res.status(403).json({ error: 'Нет доступа' });
  req.client = client;
  next();
});
