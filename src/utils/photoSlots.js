export const PHOTO_SLOTS = 3;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 МБ, столько же разрешает сервер
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const toSlots = (photos = []) => Array.from({ length: PHOTO_SLOTS }, (_, index) => photos[index] ?? null);

export const withSlot = (slots, index, value) => slots.map((slot, i) => (i === index ? value : slot));

export const compactSlots = (slots) => slots.filter(Boolean);

export function validatePhotoFile(file) {
  if (!PHOTO_TYPES.includes(file.type)) return 'Подходят только изображения JPG, PNG или WebP.';
  if (file.size > MAX_PHOTO_BYTES) return 'Файл больше 5 МБ. Выберите фото поменьше.';
  return '';
}
