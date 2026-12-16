// запрос к серверу (через прокси Vite адрес /api уходит на http://localhost:3001).
// возвращает разобранный JSON, а при любой проблеме бросает Error с понятным текстом:

export async function apiRequest(url, { method = 'GET', body, signal } = {}) {
  // файл уходит как FormData: заголовок Content-Type с границей браузер выставит сам
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  let response;
  try {
    response = await fetch(url, {
      method,
      headers: body && !isFormData ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
      signal,
    });
  } catch (error) {
    // отмену запроса  не считаем ошибкой связи
    if (error.name === 'AbortError') throw error;
    throw new Error('Нет связи с сервером. Проверьте, что он запущен.');
  }

  // ттвет 204 No Content приходит без тела 
  if (response.status === 204) return null;

  let data;
  try {
    data = await response.json();
  } catch {
    data = undefined;
  }

  if (!response.ok) {
    throw new Error(data?.error || `Ошибка сервера (${response.status})`);
  }
  // успешный ответ, но не JSON
  if (data === undefined) throw new Error('Сервер вернул неожиданный ответ');

  return data;
}

// загружает фото на сервер и возвращает { path: '/uploads/...' }
export function uploadPhoto(file) {
  const form = new FormData();
  form.append('file', file);
  return apiRequest('/api/upload', { method: 'POST', body: form });
}
