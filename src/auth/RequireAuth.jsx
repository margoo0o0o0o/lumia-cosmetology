import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './useAuth.js';
import './RequireAuth.css';

// закрывает страницу от гостей. Для админ-панели (admin) дополнительно нужны права администратора.
export default function RequireAuth({ children, admin = false }) {
  const { client, status } = useAuth();
  const location = useLocation();

  // пока сервер не ответил, кто вошёл, не выбрасываем человека на страницу входа
  if (status === 'loading') {
    return (
      <p className="auth-loading" role="status">
        Проверяем вход…
      </p>
    );
  }

  if (!client) {
    return <Navigate to={admin ? '/admin' : '/cabinet/login'} replace state={{ from: location.pathname }} />;
  }

  if (admin && !client.isAdmin) {
    return <Navigate to="/admin" replace state={{ denied: true }} />;
  }

  return children;
}
