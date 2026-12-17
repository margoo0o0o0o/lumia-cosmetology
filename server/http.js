// обёртка, чтобы ошибки из async-обработчиков и middleware попадали в общий обработчик ошибок
export const wrap = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
