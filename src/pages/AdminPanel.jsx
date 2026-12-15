import { useEffect, useRef, useState } from 'react';
import AdminSidebar from '../components/admin/AdminSidebar.jsx';
import AdminToast from '../components/admin/AdminToast.jsx';
import RecordsTab from '../components/admin/RecordsTab.jsx';
import ServicesTab from '../components/admin/ServicesTab.jsx';
import ReviewsTab from '../components/admin/ReviewsTab.jsx';
import AboutTab from '../components/admin/AboutTab.jsx';
import ContactsTab from '../components/admin/ContactsTab.jsx';
import { useToast } from '../components/contacts/useToast.js';
import { useNoIndex } from '../utils/useNoIndex.js';
import {
  ADMIN_TABS,
  ADMIN_CATEGORIES,
  ADMIN_SERVICES,
  ADMIN_REVIEWS,
  ADMIN_RECORDS,
  ADMIN_STORIES,
  ADMIN_CONTACTS,
  ADMIN_SCHEDULE,
  ADMIN_MAPS,
} from '../data/adminMock.js';
import '../components/admin/AdminPanel.css';

/*
  Админ-панель. Пока без сервера: все данные лежат в состоянии этой страницы,
  Состояние находится здесь, а не во вкладках, чтобы позже заменить useState
  на загрузку и сохранение данных через API 
*/
export default function AdminPanel() {
  const [tab, setTab] = useState('services');
  const [categories, setCategories] = useState(ADMIN_CATEGORIES);
  const [services, setServices] = useState(ADMIN_SERVICES);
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

  useEffect(() => {
    document.title = 'Админ-панель · Lumia';
  }, []);

  // при переходе между вкладками фокус уходит в начало содержимого, чтобы скринридер прочитал новый раздел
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
          Демо-режим: данные тестовые и хранятся только в браузере. После перезагрузки страницы правки сбрасываются.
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
