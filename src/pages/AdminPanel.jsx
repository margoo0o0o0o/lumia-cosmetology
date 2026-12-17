import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar.jsx';
import AdminToast from '../components/admin/AdminToast.jsx';
import RecordsTab from '../components/admin/RecordsTab.jsx';
import ServicesTab from '../components/admin/ServicesTab.jsx';
import ReviewsTab from '../components/admin/ReviewsTab.jsx';
import AboutTab from '../components/admin/AboutTab.jsx';
import ContactsTab from '../components/admin/ContactsTab.jsx';
import { useToast } from '../components/contacts/useToast.js';
import { useAuth } from '../auth/useAuth.js';
import { useApiList } from '../utils/useApiList.js';
import { useNoIndex } from '../utils/useNoIndex.js';
import { apiRequest } from '../utils/api.js';
import {
  ADMIN_TABS,
  ADMIN_STORIES,
  ADMIN_CONTACTS,
  ADMIN_SCHEDULE,
  ADMIN_MAPS,
} from '../data/adminMock.js';
import '../components/admin/AdminPanel.css';

export default function AdminPanel() {
  const [tab, setTab] = useState('services');
  // Разделы и услуги приходят с сервера: пока идёт загрузка, массивы пустые
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [servicesStatus, setServicesStatus] = useState('loading'); // loading | ready | error
  // отзывы и записи тоже приходят с сервера (маршруты /api/admin/..., доступные только администратору)
  const reviewsList = useApiList('/api/admin/reviews');
  const recordsList = useApiList('/api/admin/bookings');
  const [stories, setStories] = useState(ADMIN_STORIES);
  const [contacts, setContacts] = useState(ADMIN_CONTACTS);
  const [schedule, setSchedule] = useState(ADMIN_SCHEDULE);
  const [maps, setMaps] = useState(ADMIN_MAPS);

  const toast = useToast();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  useNoIndex();

  const loadServices = useCallback(async (signal) => {
    setServicesStatus('loading');
    try {
      const [loadedCategories, loadedServices] = await Promise.all([
        apiRequest('/api/categories', { signal }),
        apiRequest('/api/services', { signal }),
      ]);
      setCategories(loadedCategories);
      setServices(loadedServices);
      setServicesStatus('ready');
    } catch (error) {
      if (error.name === 'AbortError') return;
      setServicesStatus('error');
    }
  }, []);

  // загрузка при открытии панели; при уходе со страницы запросы отменяются
  useEffect(() => {
    const controller = new AbortController();
    loadServices(controller.signal);
    return () => controller.abort();
  }, [loadServices]);

  useEffect(() => {
    document.title = 'Админ-панель · Lumia';
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/admin', { replace: true });
    } catch (error) {
      toast.show(error.message);
    }
  };

  // при переходе между вкладками фокус уходит в начало содержимого
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus();
  }, [tab]);

  return (
    <div className="adm">
      <AdminSidebar tabs={ADMIN_TABS} active={tab} onChange={setTab} onLogout={handleLogout} />

      <main className="adm-main" ref={mainRef} tabIndex={-1} aria-labelledby="adm-title">
        <p className="adm-demo">
          Услуги, отзывы и записи хранятся в базе данных. Вкладки «Обо мне» и «Контакты» пока работают на тестовых
          данных: их правки сбрасываются после перезагрузки страницы.
        </p>

        {tab === 'records' && (
          <RecordsTab
            records={recordsList.items}
            setRecords={recordsList.setItems}
            status={recordsList.status}
            onReload={recordsList.reload}
            onToast={toast.show}
          />
        )}
        {tab === 'services' && (
          <ServicesTab
            services={services}
            setServices={setServices}
            categories={categories}
            setCategories={setCategories}
            status={servicesStatus}
            onReload={() => loadServices()}
            onToast={toast.show}
          />
        )}
        {tab === 'reviews' && (
          <ReviewsTab
            reviews={reviewsList.items}
            setReviews={reviewsList.setItems}
            services={services}
            status={reviewsList.status}
            onReload={reviewsList.reload}
            onToast={toast.show}
          />
        )}
        {tab === 'about' && <AboutTab stories={stories} setStories={setStories} onToast={toast.show} />}
        {tab === 'contacts' && (
          <ContactsTab
            contacts={contacts}
            setContacts={setContacts}
            schedule={schedule}
            setSchedule={setSchedule}
            maps={maps}
            setMaps={setMaps}
            onToast={toast.show}
          />
        )}
      </main>

      <AdminToast message={toast.message} />
    </div>
  );
}
