import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container page">
      <h1>Страница не найдена</h1>
      <p>Такой страницы пока нет.</p>
      <Link className="btn" to="/">На главную</Link>
    </div>
  );
}