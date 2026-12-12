// из ввода делаем «+375 (29) 000-00-00»
export function formatPhone(raw) {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('375')) digits = digits.slice(3);
  else if (digits.startsWith('80')) digits = digits.slice(2);
  digits = digits.slice(0, 9);

  let text = '+375';
  if (digits.length) text += ` (${digits.slice(0, 2)}`;
  if (digits.length >= 2) text += ')';
  if (digits.length > 2) text += ` ${digits.slice(2, 5)}`;
  if (digits.length > 5) text += `-${digits.slice(5, 7)}`;
  if (digits.length > 7) text += `-${digits.slice(7, 9)}`;

  return { text: digits.length ? text : '', digits };
}
