import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SiteLink from '../components/SiteLink/SiteLink.jsx';
import './AdminLogin.css';

// страница входа для персонала не должна попадать в поисковую выдачу
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);

    return () => meta.remove();
  }, []);
}

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useNoIndex();

  useEffect(() => {
    document.title = 'Вход для персонала · Lumia';
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    // авторизации пока нет: когда появится бэкенд, отправка данных будет здесь
  };

  return (
    <main className="admin-login">
      <div className="admin-login__card">
        <Link className="admin-login__logo" to="/">
          Lumia · Admin
        </Link>
        <h1 className="admin-login__subtitle">Вход для врача-косметолога</h1>

        <form onSubmit={handleSubmit}>
          <div className="admin-login__field">
            <label htmlFor="admin-email">Email администратора</label>
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="darya@lumia.by"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="admin-login__field">
            <label htmlFor="admin-password">Пароль</label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="admin-login__submit">
            Войти в панель
          </button>
        </form>

        <p className="admin-login__note">
          Доступ только для персонала. Если вы клиент, вернитесь на{' '}
          {/* Страница входа клиента ещё не готова — ссылка включится через ready: true */}
          <SiteLink to="/cabinet" ready={false} className="admin-login__link">
            страницу входа
          </SiteLink>
          .
        </p>
      </div>
    </main>
  );
}