import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import SiteLink from '../components/SiteLink/SiteLink.jsx';
import { useAuth } from '../auth/useAuth.js';
import { useNoIndex } from '../utils/useNoIndex.js';
import './AdminLogin.css';

const NO_ACCESS = 'У этой учётной записи нет доступа к админ-панели.';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { client, status, login, logout } = useAuth();

  // если сюда отправили из панели, потому что у вошедшего клиента нет прав администратора
  const [error, setError] = useState(location.state?.denied ? NO_ACCESS : '');

  useNoIndex();

  useEffect(() => {
    document.title = 'Вход для персонала · Lumia';
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError('');
    try {
      const signedIn = await login(email.trim(), password);
      if (!signedIn.isAdmin) {
        // обычному клиенту в админ-панели делать нечего: выходим и сообщаем об этом
        await logout().catch(() => {});
        setError(NO_ACCESS);
        return;
      }
      navigate('/admin/panel', { replace: true });
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Ааминистратор уже вошёл: сразу ведём в панель
  if (status === 'ready' && client?.isAdmin) return <Navigate to="/admin/panel" replace />;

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

          {error && (
            <p className="admin-login__error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="admin-login__submit" disabled={submitting}>
            {submitting ? 'Входим…' : 'Войти в панель'}
          </button>
        </form>

        <p className="admin-login__note">
          Доступ только для персонала. Если вы клиент, вернитесь на{' '}
          <SiteLink to="/cabinet/login" ready className="admin-login__link">
            страницу входа
          </SiteLink>
          .
        </p>
      </div>
    </main>
  );
}
