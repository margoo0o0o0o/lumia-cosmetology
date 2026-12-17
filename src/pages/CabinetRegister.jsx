import { useEffect } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthCard from '../components/cabinet/AuthCard.jsx';
import RegisterForm from '../components/cabinet/RegisterForm.jsx';
import { useAuth } from '../auth/useAuth.js';
import { useNoIndex } from '../utils/useNoIndex.js';

export default function CabinetRegister() {
  const { client } = useAuth();
  const location = useLocation();

  useNoIndex();

  useEffect(() => {
    document.title = 'Регистрация · Lumia';
  }, []);

  if (client) return <Navigate to="/cabinet" replace />;

  return (
    <AuthCard
      title="Регистрация"
      lead="Создайте личный кабинет, чтобы записываться на приём и оставлять отзывы."
      footer={
        <>
          Уже есть кабинет?{' '}
          <Link to="/cabinet/login" state={location.state}>
            Войти
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthCard>
  );
}
