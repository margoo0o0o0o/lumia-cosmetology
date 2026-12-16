import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.error('Не задан DATABASE_URL. Скопируйте .env.example в .env и впишите пароль от PostgreSQL.');
  process.exit(1);
}

// один пул соединений на весь сервер: pg сам берёт и возвращает соединения
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// ошибка на «простаивающем» соединении 
pool.on('error', (error) => {
  console.error('Ошибка соединения с базой данных:', error.message);
});

export const query = (text, params) => pool.query(text, params);
