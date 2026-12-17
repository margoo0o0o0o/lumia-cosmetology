SET client_encoding = 'UTF8';

CREATE TABLE IF NOT EXISTS categories (
  id       TEXT PRIMARY KEY,
  label    TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS services (
  id          TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES categories (id),
  position    INTEGER NOT NULL DEFAULT 0,
  title       TEXT NOT NULL,
  label       TEXT NOT NULL DEFAULT '',
  price       TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  for_whom    TEXT NOT NULL DEFAULT '',
  includes    TEXT NOT NULL DEFAULT '',
  how_to_book TEXT NOT NULL DEFAULT '',
  hashtags    TEXT NOT NULL DEFAULT '',
  button_text TEXT NOT NULL DEFAULT '',
  photos      TEXT[] NOT NULL DEFAULT '{}',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE services ADD COLUMN IF NOT EXISTS photos TEXT[] NOT NULL DEFAULT '{}';

CREATE INDEX IF NOT EXISTS services_category_idx ON services (category_id);

-- Начальные данные (те же, что в src/data/adminMock.js)
INSERT INTO categories (id, label, position) VALUES
  ('clean', 'Очищение и обновление', 1),
  ('tone', 'Тонус, сияние и омоложение', 2),
  ('care', 'Консультации и домашний уход', 3)
ON CONFLICT (id) DO NOTHING;

INSERT INTO services
  (id, category_id, position, title, label, price, description, for_whom, includes, how_to_book, hashtags, button_text) VALUES
  ('uz-clean', 'clean', 1, 'Ультразвуковая чистка лица', '~60 минут · Деликатное очищение', 'от 70 BYN', 'Бережное аппаратное очищение поверхности кожи с помощью ультразвуковых волн высокой частоты.', 'Тусклый, неровный цвет лица, поверхностные чёрные точки.', 'Очищение, тонизация, ультразвуковая чистка, маска.', 'Подходит для первичной записи без консультации.', '#узчистка #чистаякожа', 'Записаться на УЗ-чистку'),
  ('combo-clean', 'clean', 2, 'Комбинированная чистка + пилинг', '~90 минут · Глубокое очищение', 'от 110 BYN', 'Сочетание аппаратной и ручной чистки с энзимным пилингом для гладкой и ровной кожи.', 'Закрытые комедоны, расширенные поры, жирная и комбинированная кожа.', 'Очищение, ручная чистка, энзимный пилинг, успокаивающая маска.', 'Лучше начать с консультации, чтобы подобрать схему.', '#чистка #пилинг', 'Записаться на чистку'),
  ('biorepeel', 'clean', 3, 'Пилинг BioRePeel', '~45 минут · Мягкое обновление', 'от 95 BYN', 'Поверхностно-срединный пилинг для выравнивания тона и текстуры без сильного шелушения.', 'Следы постакне, неровный тон, возрастные изменения.', 'Очищение, нанесение пилинга, нейтрализация, SPF-защита.', 'Рекомендуется курс из нескольких процедур.', '#biorepeel #пилинг', 'Записаться на пилинг'),
  ('carboxy', 'tone', 4, 'Карбокситерапия', '~45 минут · Свежий цвет лица', 'от 80 BYN', 'Безынъекционная процедура с углекислым газом для насыщения кожи кислородом и улучшения тонуса.', 'Усталая кожа, отёки, тусклый цвет лица.', 'Очищение, нанесение геля, активация, маска.', 'Курс обычно состоит из 5–8 процедур.', '#карбокситерапия #сияние', 'Записаться на карбокситерапию'),
  ('massage', 'tone', 5, 'Массаж лица', '~50 минут · Лифтинг и расслабление', 'от 60 BYN', 'Моделирующий массаж, который снимает отёк, подтягивает овал и расслабляет мышцы лица.', 'Отёчность, мышечные зажимы, подготовка к важному событию.', 'Очищение, массаж по линиям лица, маска.', 'Подходит для регулярного ухода раз в неделю.', '#массажлица #лифтинг', 'Записаться на массаж'),
  ('biorev', 'tone', 6, 'Биоревитализация', '~60 минут · Увлажнение изнутри', 'от 150 BYN', 'Инъекционное введение гиалуроновой кислоты для глубокого увлажнения и упругости кожи.', 'Сухая, обезвоженная кожа, первые признаки возрастных изменений.', 'Консультация, подбор препарата, процедура, рекомендации по уходу.', 'Предварительно нужна консультация врача.', '#биоревитализация #увлажнение', 'Записаться на консультацию'),
  ('consult', 'care', 7, 'Консультация и подбор ухода', '~45 минут · Разбор вашей кожи', '40 BYN', 'Осмотр кожи, разбор домашнего ухода и подбор схемы под ваш тип кожи и бюджет.', 'Тем, кто не знает, с чего начать, или хочет пересмотреть уход.', 'Осмотр, разбор косметички, схема ухода на утро и вечер.', 'Хороший первый шаг перед любой процедурой.', '#консультация #домашнийуход', 'Записаться на консультацию'),
  ('rosacea', 'care', 8, 'Уход при розацее', '~60 минут · Мягкое восстановление', 'от 75 BYN', 'Деликатные процедуры и подбор домашнего ухода для чувствительной кожи, склонной к покраснениям.', 'Покраснения, сосудистая сеточка, реакция на холод и стресс.', 'Осмотр, успокаивающие процедуры, схема домашнего ухода.', 'Запись через консультацию.', '#розацеа #чувствительнаякожа', 'Записаться на консультацию')
ON CONFLICT (id) DO NOTHING;

-- Клиенты личного кабинета. Пароль хранится только в виде хеша bcrypt.
-- is_admin даёт доступ в админ-панель (назначается командой npm run make-admin).
CREATE TABLE IF NOT EXISTS clients (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  phone         TEXT NOT NULL,
  email         TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  is_admin      BOOLEAN NOT NULL DEFAULT false,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Email уникален без учёта регистра: Anna@mail.com и anna@mail.com это один клиент
CREATE UNIQUE INDEX IF NOT EXISTS clients_email_unique ON clients (lower(email));

-- отзывы. Новые приходят со статусом pending и появляются на сайте после публикации в админке.
CREATE TABLE IF NOT EXISTS reviews (
  id          TEXT PRIMARY KEY,
  client_id   INTEGER REFERENCES clients (id) ON DELETE SET NULL,
  name        TEXT NOT NULL,
  meta        TEXT NOT NULL DEFAULT '',
  rating      INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  text        TEXT NOT NULL,
  service_id  TEXT REFERENCES services (id) ON DELETE SET NULL,
  status      TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'published')),
  review_date DATE NOT NULL DEFAULT ((now() AT TIME ZONE 'Europe/Minsk')::date),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS reviews_status_idx ON reviews (status, review_date DESC);

-- записи на приём. Услуга хранится названием, чтобы запись не менялась при переименовании услуги.
CREATE TABLE IF NOT EXISTS bookings (
  id           SERIAL PRIMARY KEY,
  client_id    INTEGER REFERENCES clients (id) ON DELETE SET NULL,
  client_name  TEXT NOT NULL,
  phone        TEXT NOT NULL,
  service      TEXT NOT NULL,
  booking_date DATE NOT NULL,
  slot         TEXT NOT NULL,
  comment      TEXT NOT NULL DEFAULT '',
  status       TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'confirmed', 'done', 'cancelled')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS bookings_client_idx ON bookings (client_id);

-- один клиент не может дважды записаться на одно и то же время (отменённые записи не считаются)
CREATE UNIQUE INDEX IF NOT EXISTS bookings_client_slot_unique
  ON bookings (client_id, booking_date, slot) WHERE status <> 'cancelled';

-- начальные отзывы (те же, что были на странице «Отзывы»)
INSERT INTO reviews (id, name, meta, rating, text, service_id, status, review_date) VALUES
  ('seed-anna', 'Анна К.', '6 месяцев с Lumia', 5, 'Наконец-то поняла, что именно нужно моей коже. Дарья подробно объяснила каждую процедуру и подобрала домашний уход. Перестала покупать лишнее, кожа стала намного спокойнее.', 'uz-clean', 'published', '2026-11-10'),
  ('seed-ksenia', 'Ксения Д.', 'Массаж лица', 5, 'Записываюсь на массаж лица перед важными мероприятиями. Эффект лифтинга виден сразу, отёк уходит, макияж ложится идеально. Очень приятная атмосфера и индивидуальный подход.', 'massage', 'published', '2026-08-10'),
  ('seed-alina', 'Алина Ф.', 'Пилинг BioRePeel', 5, 'Боялась пилингов, но Дарья развеяла все страхи. Сделали BioRePeel, кожа обновилась, ушли следы от старых воспалений. Никакого сильного шелушения не было, только лёгкое. Буду ходить курсом.', 'biorepeel', 'published', '2026-02-14'),
  ('seed-maria', 'Мария В.', 'Курс карбокситерапии', 5, 'Очень рада, что попала к врачу, а не просто к косметологу. Дарья всё объяснила с медицинской точки зрения и не навязывала лишних процедур. Результат виден уже после курса — цвет лица свежий, отёки ушли.', 'carboxy', 'published', '2025-11-02'),
  ('seed-svetlana', 'Светлана Р.', 'Уход при розацее', 5, 'У меня чувствительная кожа, склонная к покраснениям. Дарья подобрала максимально мягкий уход и процедуры. Лицо перестало реагировать на холод и стресс красными пятнами. Спасибо за профессионализм.', 'rosacea', 'published', '2025-09-25'),
  ('seed-viktoria', 'Виктория П.', 'Комбинированная чистка', 5, 'Пришла с проблемой закрытых комедонов. Дарья сделала комбинированную чистку и назначила энзимный пилинг. Через месяц кожа стала гладкой, поры заметно сузились. Очень довольна результатом!', 'combo-clean', 'published', '2025-07-18'),
  ('seed-darya', 'Дарья Л.', 'Биоревитализация', 5, 'Делала биоревитализацию. Препарат подобрали под мою кожу, всё прошло комфортно. Папулы прошли за день, как и говорила Дарья. Кожа теперь увлажнена и выглядит отдохнувшей.', 'biorev', 'published', '2025-03-12'),
  ('seed-ekaterina', 'Екатерина С.', 'Подбор ухода', 5, 'Подобрала домашний уход, и высыпаний стало заметно меньше. Отдельное спасибо за то, что не пришлось покупать кучу баночек — всё по делу. Схема простая, реально соблюдать каждый день.', 'consult', 'published', '2024-09-20'),
  ('seed-olga', 'Ольга М.', 'Массаж лица', 5, 'Хожу на массаж лица раз в неделю. Это не только про внешность, но и про расслабление. После сеанса лицо словно светится, овал подтягивается. Очень бережное отношение к клиенту.', 'massage', 'published', '2024-05-05')
ON CONFLICT (id) DO NOTHING;

