# Сервер Lumia (Node.js + Express + PostgreSQL)

## Быстрый запуск

```bash
# 1. База (один раз)
psql -U postgres -c "CREATE DATABASE lumia_db WITH ENCODING 'UTF8' TEMPLATE template0;"
psql -U postgres -d lumia_db -f server/schema.sql

# 2. Сервер
cd server
cp .env.example .env    
npm install
npm start                # Сервер запущен на http://localhost:3001

# 3. Сайт (в другом терминале, из корня проекта)
npm run dev
```

## API

| Метод | Адрес | Что делает |
|---|---|---|
| GET | `/api/health` | проверка, что сервер и база работают |
| GET | `/api/categories` | список разделов |
| POST | `/api/categories` | создать раздел (`{ "label": "…" }`) |
| DELETE | `/api/categories/:id` | удалить раздел; если в нём есть услуги, ответ 400 «Нельзя удалить раздел, в нём есть услуги» |
| GET | `/api/services` | список услуг |
| POST | `/api/services` | создать услугу |
| PUT | `/api/services/:id` | изменить услугу |
| DELETE | `/api/services/:id` | удалить услугу |
| POST | `/api/upload` | загрузить фото (поле формы `file`), ответ: `{ "path": "/uploads/имя.jpg" }` |
| GET | `/uploads/имя.jpg` | отдаёт загруженный файл |

Поля услуги: `id`, `category`, `title`, `label`, `price`, `description`, `forWhom`, `includes`, `howToBook`, `hashtags`, `buttonText`, `photos` (массив путей к фото, не больше 3).

Ошибки приходят в виде `{ "error": "текст" }` с кодом 400 (неверные данные), 404 (не найдено) или 500.

## Фото услуг

- Файлы сохраняются в папку `server/uploads/` под новыми именами вида `1700000000000-ab12cd34.jpg`.
- Разрешены JPG, PNG и WebP до 5 МБ. Тип проверяется по содержимому файла, а не по расширению.
- В базе (колонка `photos`, тип `TEXT[]`) хранятся только пути `/uploads/...`, сами файлы лежат на диске.
- Когда фото убирают из услуги или услугу удаляют, файл с диска тоже удаляется.
- Если базу создавали до появления фото, запустите `schema.sql` ещё раз: он добавит колонку `photos`.
