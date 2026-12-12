// Сколько полных календарных лет прошло с года startYear. Число меняется само 1 января, переписывать его вручную не нужно.
export function yearsSince(startYear, now = new Date()) {
  return now.getFullYear() - startYear;
}

// Слово «год» в нужной форме: 1 год, 2 года, 5 лет
export function pluralYears(count) {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return 'лет';
  if (last === 1) return 'год';
  if (last >= 2 && last <= 4) return 'года';
  return 'лет';
}
