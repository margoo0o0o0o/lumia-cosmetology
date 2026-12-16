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

// фото хранятся как пути вида /uploads/имя.jpg. другие строки (внешние ссылки, пути с «..» и слэшами) не принимаем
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
