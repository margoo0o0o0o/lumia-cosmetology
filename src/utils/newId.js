// временный идентификатор для новых записей, пока нет базы данных.
// когда появится сервер, id будет выдавать он.
export function newId(prefix) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
