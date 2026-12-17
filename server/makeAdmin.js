import 'dotenv/config';
import { pool } from './db.js';

// использование: npm run make-admin -- anna@example.com
// клиент должен быть зарегистрирован на сайте (/cabinet/register).
const email = (process.argv[2] || '').trim().toLowerCase();

if (!email) {
  console.error('Укажите email: npm run make-admin -- anna@example.com');
  process.exit(1);
}

try {
  const result = await pool.query('UPDATE clients SET is_admin = true WHERE lower(email) = $1', [email]);
  if (result.rowCount === 0) {
    console.error(`Клиент ${email} не найден. Сначала зарегистрируйтесь на сайте: /cabinet/register`);
    process.exitCode = 1;
  } else {
    console.log(`Готово: ${email} теперь администратор.`);
  }
} finally {
  await pool.end();
}
