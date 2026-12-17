import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingsList from '../components/cabinet/BookingsList.jsx';
import ReviewForm from '../components/reviews/ReviewForm.jsx';
import SiteLink from '../components/SiteLink/SiteLink.jsx';
import { useAuth } from '../auth/useAuth.js';
import { CONTACTS } from '../data/home.js';
import { formatStoredPhone } from '../utils/format.js';
import { useApiList } from '../utils/useApiList.js';
import { useNoIndex } from '../utils/useNoIndex.js';
import '../components/cabinet/Cabinet.css';

export default function Cabinet() {
  const { client, logout } = useAuth();
  const navigate = useNavigate();
  const bookings = useApiList('/api/bookings/my');
  const [logoutError, setLogoutError] = useState('');

  useNoIndex();

  useEffect(() => {
    document.title = 'Личный кабинет · Lumia';
  }, []);

  const handleLogout = async () => {
    setLogoutError('');
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (error) {
      setLogoutError(error.message);
    }
  };

  const firstName = client.name.split(' ')[0];

  return (
    <div className="container cabinet">
      <section className="cab-hero" aria-labelledby="cabinet-title">
        <div>
          <h1 id="cabinet-title">Здравствуйте, {firstName}!</h1>
          <p>Здесь ваши записи на приём. После процедуры можно оставить отзыв.</p>
        </div>
        <div className="cab-hero__actions">
          <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn">
            Записаться
          </SiteLink>
          <button type="button" className="btn btn--outline" onClick={handleLogout}>
            Выйти
          </button>
        </div>
        {logoutError && (
          <p className="cab-logout-error" role="alert">
            {logoutError}
          </p>
        )}
      </section>

      <div className="cab-grid">
        <section className="cab-card" aria-labelledby="cabinet-profile">
          <h2 id="cabinet-profile">Мои данные</h2>
          <dl className="cab-profile">
            <div>
              <dt>Имя</dt>
              <dd>{client.name}</dd>
            </div>
            <div>
              <dt>Телефон</dt>
              <dd>{formatStoredPhone(client.phone)}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{client.email}</dd>
            </div>
          </dl>
        </section>

        <section className="cab-card" aria-labelledby="cabinet-bookings">
          <h2 id="cabinet-bookings">Мои записи</h2>
          <BookingsList bookings={bookings.items} status={bookings.status} onReload={bookings.reload} />
        </section>
      </div>

      <ReviewForm />
    </div>
  );
}
