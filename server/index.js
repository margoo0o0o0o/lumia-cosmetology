import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { pool, query } from './db.js';
import { parseCategory, parseService } from './validation.js';
import {
  ALLOWED_TYPES,
  MAX_UPLOAD_BYTES,
  UPLOADS_DIR,
  UPLOADS_URL,
  deleteImage,
  detectImageExtension,
  ensureUploadsDir,
  saveImage,
} from './uploads.js';

const PORT = Number(process.env.PORT) || 3001;

const app = express();

app.use(cors({ origin: (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',') }));
app.use(express.json({ limit: '100kb' }));

// загруженные фото раздаются как обычные файлы: http://localhost:3001/uploads/имя.jpg.
// имена уникальные и не меняются
app.use(
  UPLOADS_URL,
  express.static(UPLOADS_DIR, {
    maxAge: '30d',
    immutable: true,
    index: false,
    setHeaders: (res) => res.setHeader('X-Content-Type-Options', 'nosniff'),
  }),
);

// поля таблицы services в том виде, в каком их ждёт фронтенд 
const SERVICE_COLUMNS = `
  id,
  category_id AS category,
  title,
  label,
  price,
  description,
  for_whom AS "forWhom",
  includes,
  how_to_book AS "howToBook",
  hashtags,
  button_text AS "buttonText",
  photos
`;

// новые id создаёт сервер: «svc-3f9a1c2e»
const newId = (prefix) => `${prefix}-${randomUUID().slice(0, 8)}`;

// обёртка, чтобы ошибки из async-обработчиков попадали в общий обработчик ошибок
const wrap = (handler) => (req, res, next) => Promise.resolve(handler(req, res)).catch(next);

// удаляет файлы фото, которые больше не используются ни одной услугой.
// сбой при удалении файла не должен ломать ответ клиенту, поэтому ошибки только пишутся в лог.
async function removeUnusedPhotos(paths) {
  for (const photo of paths) {
    try {
      const { rows } = await query('SELECT 1 FROM services WHERE $1 = ANY(photos) LIMIT 1', [photo]);
      if (rows.length === 0) await deleteImage(photo);
    } catch (error) {
      console.error(`Не удалось удалить файл ${photo}:`, error.message);
    }
  }
}


app.get(
  '/api/health',
  wrap(async (req, res) => {
    await query('SELECT 1');
    res.json({ ok: true });
  }),
);


// Файл сначала попадает в память, проверяется и только потом записывается на диск
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_UPLOAD_BYTES, files: 1 },
  // неподходящий тип пропускаем без файла, ниже вернётся понятная ошибка 400
  fileFilter: (req, file, callback) => callback(null, ALLOWED_TYPES.has(file.mimetype)),
});

app.post(
  '/api/upload',
  upload.single('file'),
  wrap(async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'Загрузите изображение в формате JPG, PNG или WebP' });
    }

    // содержимое должно быть настоящей картинкой, а не просто файлом с картиночным расширением
    const extension = detectImageExtension(req.file.buffer);
    if (!extension) {
      return res.status(400).json({ error: 'Файл не похож на изображение JPG, PNG или WebP' });
    }

    const photoPath = await saveImage(req.file.buffer, extension);
    res.status(201).json({ path: photoPath });
  }),
);


app.get(
  '/api/categories',
  wrap(async (req, res) => {
    const { rows } = await query('SELECT id, label FROM categories ORDER BY position, label');
    res.json(rows);
  }),
);

app.post(
  '/api/categories',
  wrap(async (req, res) => {
    const { value, error } = parseCategory(req.body);
    if (error) return res.status(400).json({ error });

    const { rows } = await query(
      `INSERT INTO categories (id, label, position)
       VALUES ($1, $2, (SELECT COALESCE(MAX(position), 0) + 1 FROM categories))
       RETURNING id, label`,
      [newId('cat'), value.label],
    );
    res.status(201).json(rows[0]);
  }),
);

app.delete(
  '/api/categories/:id',
  wrap(async (req, res) => {
    let result;
    try {
      result = await query('DELETE FROM categories WHERE id = $1', [req.params.id]);
    } catch (error) {
      if (error.code === '23503') {
        return res.status(400).json({ error: 'Нельзя удалить раздел, в нём есть услуги' });
      }
      throw error;
    }

    if (result.rowCount === 0) return res.status(404).json({ error: 'Раздел не найден' });
    res.status(204).end();
  }),
);


app.get(
  '/api/services',
  wrap(async (req, res) => {
    const { rows } = await query(`SELECT ${SERVICE_COLUMNS} FROM services ORDER BY position, created_at`);
    res.json(rows);
  }),
);

app.post(
  '/api/services',
  wrap(async (req, res) => {
    const { value, error } = parseService(req.body);
    if (error) return res.status(400).json({ error });

    // новая услуга встаёт в начало списка, как и на фронтенде
    const { rows } = await query(
      `INSERT INTO services
         (id, category_id, position, title, label, price, description, for_whom, includes, how_to_book, hashtags, button_text, photos)
       VALUES
         ($1, $2, (SELECT COALESCE(MIN(position), 1) - 1 FROM services), $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING ${SERVICE_COLUMNS}`,
      [
        newId('svc'),
        value.category,
        value.title,
        value.label,
        value.price,
        value.description,
        value.forWhom,
        value.includes,
        value.howToBook,
        value.hashtags,
        value.buttonText,
        value.photos,
      ],
    );
    res.status(201).json(rows[0]);
  }),
);

app.put(
  '/api/services/:id',
  wrap(async (req, res) => {
    const { value, error } = parseService(req.body);
    if (error) return res.status(400).json({ error });

    // старый список фото нужен, чтобы после сохранения удалить файлы, которые убрали из услуги
    const current = await query('SELECT photos FROM services WHERE id = $1', [req.params.id]);
    if (current.rows.length === 0) return res.status(404).json({ error: 'Услуга не найдена' });

    const { rows } = await query(
      `UPDATE services SET
         category_id = $2,
         title = $3,
         label = $4,
         price = $5,
         description = $6,
         for_whom = $7,
         includes = $8,
         how_to_book = $9,
         hashtags = $10,
         button_text = $11,
         photos = $12,
         updated_at = now()
       WHERE id = $1
       RETURNING ${SERVICE_COLUMNS}`,
      [
        req.params.id,
        value.category,
        value.title,
        value.label,
        value.price,
        value.description,
        value.forWhom,
        value.includes,
        value.howToBook,
        value.hashtags,
        value.buttonText,
        value.photos,
      ],
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Услуга не найдена' });

    await removeUnusedPhotos(current.rows[0].photos.filter((photo) => !value.photos.includes(photo)));
    res.json(rows[0]);
  }),
);

app.delete(
  '/api/services/:id',
  wrap(async (req, res) => {
    const result = await query('DELETE FROM services WHERE id = $1 RETURNING photos', [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Услуга не найдена' });

    await removeUnusedPhotos(result.rows[0].photos);
    res.status(204).end();
  }),
);


app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// четыре параметра обязательны: так Express понимает, что это обработчик ошибок
// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Некорректный JSON' });
  if (error.type === 'entity.too.large') return res.status(413).json({ error: 'Слишком большой запрос' });
  // Ошибки multer: файл больше лимита и прочие проблемы с загрузкой
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: `Файл больше ${MAX_UPLOAD_BYTES / 1024 / 1024} МБ` });
  }
  if (error.name === 'MulterError') return res.status(400).json({ error: 'Не удалось загрузить файл' });
  // нарушение внешнего ключа: такого раздела нет в базе
  if (error.code === '23503') return res.status(400).json({ error: 'Такого раздела не существует' });

  console.error(error);
  res.status(500).json({ error: 'Ошибка сервера' });
});


async function start() {
  try {
    await pool.query('SELECT 1');
  } catch (error) {
    console.error('Не удалось подключиться к базе данных:', error.message);
    console.error('Проверьте DATABASE_URL в server/.env и что PostgreSQL запущен.');
    process.exit(1);
  }

  await ensureUploadsDir();

  const server = app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
  });

  const shutdown = () => {
    server.close(() => pool.end().then(() => process.exit(0)));
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start();
