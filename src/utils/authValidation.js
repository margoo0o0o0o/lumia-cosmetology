import { formatPhone } from './phone.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Те же правила, что и на сервере: сервер всё равно проверяет данные ещё раз
export function validateRegister(values) {
  const errors = {};

  if (values.name.trim().length < 2) errors.name = 'Введите имя';

  const { digits } = formatPhone(values.phone);
  if (digits.length !== 9) errors.phone = 'Введите номер полностью';
  else if (!/^(25|29|33|44)/.test(digits)) errors.phone = 'Код оператора: 25, 29, 33 или 44';

  if (!EMAIL.test(values.email.trim())) errors.email = 'Введите корректный email';

  if (values.password.length < 8) errors.password = 'Пароль должен быть не короче 8 символов';
  else if (new TextEncoder().encode(values.password).length > 72) errors.password = 'Пароль слишком длинный';

  return errors;
}

export function validateLogin(values) {
  const errors = {};
  if (!EMAIL.test(values.email.trim())) errors.email = 'Введите корректный email';
  if (!values.password) errors.password = 'Введите пароль';
  return errors;
}

export function safeRedirect(path, fallback = '/cabinet') {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') ? path : fallback;
}
