import { useEffect } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthCard from '../components/cabinet/AuthCard.jsx';
import LoginForm from '../components/cabinet/LoginForm.jsx';
import { useAuth } from '../auth/useAuth.js';
import { useNoIndex } from '../utils/useNoIndex.js';

export default function CabinetLogin() {
  const { client } = useAuth();
  const location = useLocation();

  useNoIndex();

  useEffect(() => {
    document.title = 'Вход в личный кабинет · Lumia';
  }, []);

  // Вошедшему клиенту форма входа не нужна
  if (client) return <Navigate to="/cabinet" replace />;

  return (
    <AuthCard
      title="Вход в личный кабинет"
      lead="Здесь ваши записи на приём и возможность оставить отзыв."
      footer={
        <>
          Ещё нет кабинета?{' '}
          <Link to="/cabinet/register" state={location.state}>
            Зарегистрироваться
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthCard>
  );
}
