import { useCallback, useEffect, useRef, useState } from 'react';
import AdminSidebar from '../components/admin/AdminSidebar.jsx';
import AdminToast from '../components/admin/AdminToast.jsx';
import RecordsTab from '../components/admin/RecordsTab.jsx';
import ServicesTab from '../components/admin/ServicesTab.jsx';
import ReviewsTab from '../components/admin/ReviewsTab.jsx';
import AboutTab from '../components/admin/AboutTab.jsx';
import ContactsTab from '../components/admin/ContactsTab.jsx';
import { useToast } from '../components/contacts/useToast.js';
import { useNoIndex } from '../utils/useNoIndex.js';
import { apiRequest } from '../utils/api.js';
import {
  ADMIN_TABS,
  ADMIN_REVIEWS,
  ADMIN_RECORDS,
  ADMIN_STORIES,
  ADMIN_CONTACTS,
  ADMIN_SCHEDULE,
  ADMIN_MAPS,
} from '../data/adminMock.js';
import '../components/admin/AdminPanel.css';

export default function AdminPanel() {
  const [tab, setTab] = useState('services');
  // разделы и услуги приходят с сервера: пока идёт загрузка, массивы пустые
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [servicesStatus, setServicesStatus] = useState('loading'); // loading | ready | error
  const [reviews, setReviews] = useState(ADMIN_REVIEWS);
  const [records, setRecords] = useState(ADMIN_RECORDS);
  const [stories, setStories] = useState(ADMIN_STORIES);
  const [contacts, setContacts] = useState(ADMIN_CONTACTS);
  const [schedule, setSchedule] = useState(ADMIN_SCHEDULE);
  const [maps, setMaps] = useState(ADMIN_MAPS);

  const toast = useToast();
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
      <AdminSidebar tabs={ADMIN_TABS} active={tab} onChange={setTab} />

      <main className="adm-main" ref={mainRef} tabIndex={-1} aria-labelledby="adm-title">
        <p className="adm-demo">
          Услуги и разделы хранятся в базе данных. Остальные вкладки пока работают на тестовых данных: их правки
          сбрасываются после перезагрузки страницы.
        </p>

        {tab === 'records' && (
          <RecordsTab records={records} setRecords={setRecords} services={services} onToast={toast.show} />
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
          <ReviewsTab reviews={reviews} setReviews={setReviews} services={services} onToast={toast.show} />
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
