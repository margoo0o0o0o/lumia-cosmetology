// вспомогательные функции для каталога услуг
// цвета карточек чередуются по порядку разделов: песочный, розовый, зелёный
export const CATALOG_TONES = ['sand', 'rose', 'sage'];

export function toneFor(categories, categoryId) {
  const index = categories.findIndex((category) => category.id === categoryId);
  return CATALOG_TONES[(index < 0 ? 0 : index) % CATALOG_TONES.length];
}

// в фильтрах показываем только разделы, в которых есть услуги: пустые посетителю не нужны
export function usedCategories(categories, services) {
  return categories.filter((category) => services.some((service) => service.category === category.id));
}

export function filterServices(services, filter) {
  return filter === 'all' ? services : services.filter((service) => service.category === filter);
}

// текст из админ-панели может состоять из нескольких строк: каждая становится абзацем
export function splitLines(text) {
  return (text || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

// 1 услуга, 2 услуги, 5 услуг
export function pluralServices(count) {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return 'услуг';
  if (last === 1) return 'услуга';
  if (last >= 2 && last <= 4) return 'услуги';
  return 'услуг';
}
