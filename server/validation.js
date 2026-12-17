// проверка данных, которые приходят с фронтенда. Возвращает { value } или { error }.

const MAX = {
  id: 100,
  title: 200,
  label: 200,
  price: 100,
  description: 2000,
  forWhom: 1000,
  includes: 1000,
  howToBook: 1000,
  hashtags: 300,
  buttonText: 100,
};

export const MAX_PHOTOS = 3;

// фото хранятся как пути вида /uploads/имя.jpg
const PHOTO_PATH = /^\/uploads\/[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/;

const isObject = (body) => body !== null && typeof body === 'object' && !Array.isArray(body);

// не строка превращается в пустую, лишние пробелы по краям убираются
const text = (value) => (typeof value === 'string' ? value.trim() : '');

// список путей к фото: не больше MAX_PHOTOS, без повторов. Если поле не прислали, считаем список пустым
function parsePhotos(photos) {
  if (photos === undefined) return { value: [] };
  if (!Array.isArray(photos)) return { error: 'Фото должны быть списком путей' };
  if (photos.length > MAX_PHOTOS) return { error: `У услуги может быть не больше ${MAX_PHOTOS} фото` };
  if (!photos.every((photo) => typeof photo === 'string' && PHOTO_PATH.test(photo))) {
    return { error: 'Некорректный путь к фото' };
  }
  return { value: [...new Set(photos)] };
}

export function parseService(body) {
  if (!isObject(body)) return { error: 'Ожидался JSON-объект' };

  const value = {
    category: text(body.category),
    title: text(body.title),
    label: text(body.label),
    price: text(body.price),
    description: text(body.description),
    forWhom: text(body.forWhom),
    includes: text(body.includes),
    howToBook: text(body.howToBook),
    hashtags: text(body.hashtags),
    buttonText: text(body.buttonText),
  };

  if (!value.title) return { error: 'Введите название услуги' };
  if (!value.category) return { error: 'Выберите раздел' };
  // category — это id раздела, поэтому ограничение у него своё
  if (value.category.length > MAX.id) return { error: 'Некорректный раздел' };

  for (const [field, content] of Object.entries(value)) {
    if (field !== 'category' && content.length > MAX[field]) {
      return { error: `Поле «${field}» длиннее ${MAX[field]} символов` };
    }
  }

  const photos = parsePhotos(body.photos);
  if (photos.error) return { error: photos.error };

  return { value: { ...value, photos: photos.value } };
}

export function parseCategory(body) {
  if (!isObject(body)) return { error: 'Ожидался JSON-объект' };

  const label = text(body.label);
  if (!label) return { error: 'Введите название раздела' };
  if (label.length > MAX.label) return { error: `Название раздела длиннее ${MAX.label} символов` };

  return { value: { label } };
}

/* клиенты, отзывы, записи */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const REVIEW_STATUSES = ['pending', 'published'];
export const BOOKING_STATUSES = ['new', 'confirmed', 'done', 'cancelled'];

// сегоднящняя дата
export const todayInMinsk = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Minsk' }).format(now);

export function parsePhone(value) {
  if (typeof value !== 'string') return null;
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('375')) digits = digits.slice(3);
  else if (digits.startsWith('80')) digits = digits.slice(2);
  if (digits.length !== 9 || !/^(25|29|33|44)/.test(digits)) return null;
  return `+375${digits}`;
}

export function publicName(name) {
  const parts = String(name).trim().split(/\s+/);
  if (parts.length < 2) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1].charAt(0).toUpperCase()}.`;
}

export function parseRegister(body) {
  if (!isObject(body)) return { error: 'Ожидался JSON-объект' };

  const name = text(body.name).replace(/\s+/g, ' ');
  if (name.length < 2) return { error: 'Введите имя' };
  if (name.length > 60) return { error: 'Имя длиннее 60 символов' };

  const phone = parsePhone(body.phone);
  if (!phone) return { error: 'Введите номер телефона в формате +375 (29) 000-00-00' };

  const email = text(body.email).toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) return { error: 'Введите корректный email' };

  const password = typeof body.password === 'string' ? body.password : '';
  if (password.length < 8) return { error: 'Пароль должен быть не короче 8 символов' };
  if (Buffer.byteLength(password) > 72) return { error: 'Пароль слишком длинный (не больше 72 байт)' };

  return { value: { name, phone, email, password } };
}

export function parseLogin(body) {
  if (!isObject(body)) return { error: 'Ожидался JSON-объект' };

  const email = text(body.email).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';
  if (!email || !password || email.length > 254 || password.length > 200) {
    return { error: 'Введите email и пароль' };
  }
  return { value: { email, password } };
}

export function parseReview(body) {
  if (!isObject(body)) return { error: 'Ожидался JSON-объект' };

  const rating = body.rating;
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { error: 'Поставьте оценку от 1 до 5' };

  const reviewText = text(body.text);
  if (reviewText.length < 10) return { error: 'Отзыв слишком короткий: напишите хотя бы 10 символов' };
  if (reviewText.length > 1000) return { error: 'Отзыв длиннее 1000 символов' };

  const serviceId = text(body.serviceId);
  if (serviceId.length > MAX.id) return { error: 'Некорректная услуга' };

  return { value: { rating, text: reviewText, serviceId: serviceId || null } };
}

// изменения отзыва в админке: можно прислать любое из полей status, meta, text, serviceId
export function parseReviewPatch(body) {
  if (!isObject(body)) return { error: 'Ожидался JSON-объект' };

  const patch = {};
  if (body.status !== undefined) {
    if (!REVIEW_STATUSES.includes(body.status)) return { error: 'Некорректный статус' };
    patch.status = body.status;
  }
  if (body.meta !== undefined) {
    const meta = text(body.meta);
    if (meta.length > 100) return { error: 'Подпись длиннее 100 символов' };
    patch.meta = meta;
  }
  if (body.text !== undefined) {
    const reviewText = text(body.text);
    if (reviewText.length < 10 || reviewText.length > 1000) return { error: 'Текст отзыва: от 10 до 1000 символов' };
    patch.text = reviewText;
  }
  if (body.serviceId !== undefined) {
    const serviceId = text(body.serviceId);
    if (serviceId.length > MAX.id) return { error: 'Некорректная услуга' };
    patch.serviceId = serviceId || null;
  }

  if (Object.keys(patch).length === 0) return { error: 'Нет данных для изменения' };
  return { value: patch };
}

// запись на приём. today — сегодняшняя дата 
export function parseBooking(body, { today, defaults }) {
  if (!isObject(body)) return { error: 'Ожидался JSON-объект' };

  const name = text(body.name).replace(/\s+/g, ' ') || defaults.name;
  if (name.length < 2 || name.length > 60) return { error: 'Введите имя (от 2 до 60 символов)' };

  const phone = body.phone ? parsePhone(body.phone) : defaults.phone;
  if (!phone) return { error: 'Введите номер телефона в формате +375 (29) 000-00-00' };

  const service = text(body.service);
  if (!service) return { error: 'Выберите услугу' };
  if (service.length > 200) return { error: 'Название услуги длиннее 200 символов' };

  const date = text(body.date);
  if (!ISO_DATE.test(date)) return { error: 'Выберите дату' };
  const parsed = new Date(`${date}T12:00:00Z`);
  // отсекаем несуществующие даты вроде 2026-02-31
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    return { error: 'Выберите существующую дату' };
  }
  if (date < today) return { error: 'Эта дата уже прошла' };
  const limit = new Date(`${today}T12:00:00Z`);
  limit.setUTCFullYear(limit.getUTCFullYear() + 1);
  if (parsed > limit) return { error: 'Записаться можно не больше чем на год вперёд' };

  const slot = text(body.slot);
  if (!TIME.test(slot)) return { error: 'Выберите время приёма' };

  const comment = text(body.comment);
  if (comment.length > 500) return { error: 'Комментарий длиннее 500 символов' };

  return { value: { name, phone, service, date, slot, comment } };
}

export function parseBookingPatch(body) {
  if (!isObject(body) || !BOOKING_STATUSES.includes(body.status)) return { error: 'Некорректный статус' };
  return { value: { status: body.status } };
}
