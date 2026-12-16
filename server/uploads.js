import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// загруженные фото лежат в server/uploads/ и раздаются сервером по адресу /uploads/<имя файла>
export const UPLOADS_DIR = fileURLToPath(new URL('./uploads', import.meta.url));
export const UPLOADS_URL = '/uploads';

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 МБ
export const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

// тип файла определяем по его первым байтам, а не по имени или заголовку из браузера:
// возвращает расширение или null, если это не JPG, PNG и не WebP.
export function detectImageExtension(buffer) {
  if (!buffer || buffer.length < 12) return null;

  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (isJpeg) return '.jpg';

  const isPng = buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (isPng) return '.png';

  const isWebp = buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP';
  if (isWebp) return '.webp';

  return null;
}

export async function ensureUploadsDir() {
  await mkdir(UPLOADS_DIR, { recursive: true });
}

// сохраняет файл под новым именем (имя из браузера не используется) и возвращает путь для сайта
export async function saveImage(buffer, extension) {
  const name = `${Date.now()}-${randomUUID().slice(0, 8)}${extension}`;
  await writeFile(path.join(UPLOADS_DIR, name), buffer);
  return `${UPLOADS_URL}/${name}`;
}

// удаляет файл по пути вида /uploads/имя.jpg. берётся только имя файла,
// поэтому выйти за пределы папки uploads нельзя. файла нет - не ошибка.
export async function deleteImage(photoPath) {
  const name = path.basename(photoPath);
  try {
    await unlink(path.join(UPLOADS_DIR, name));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
