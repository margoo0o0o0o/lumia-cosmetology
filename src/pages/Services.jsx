import { useCallback, useEffect, useState } from 'react';
import ServiceFilters from '../components/services/ServiceFilters.jsx';
import ServiceItem from '../components/services/ServiceItem.jsx';
import CtaBanner from '../components/home/CtaBanner.jsx';
import { SERVICES_CTA, SERVICES_INTRO, SERVICES_TEXT } from '../data/services.js';
import { apiRequest } from '../utils/api.js';
import { filterServices, pluralServices, toneFor, usedCategories } from '../utils/catalog.js';
import '../components/services/Services.css';

export default function Services() {
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [filter, setFilter] = useState('all');

  const load = useCallback(async (signal) => {
    setStatus('loading');
    try {
      const [loadedCategories, loadedServices] = await Promise.all([
        apiRequest('/api/categories', { signal }),
        apiRequest('/api/services', { signal }),
      ]);
      if (!Array.isArray(loadedCategories) || !Array.isArray(loadedServices)) {
        throw new Error('Неожиданный ответ сервера');
      }
      setCategories(loadedCategories);
      setServices(loadedServices);
      setStatus('ready');
    } catch (error) {
      if (error.name === 'AbortError') return;
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    document.title = 'Услуги · Lumia';
  }, []);

  // загрузка при открытии страницы; при уходе со страницы запросы отменяются
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const filterCategories = usedCategories(categories, services);
  const visible = filterServices(services, filter);

  return (
    <div className="container services">
      <section className="services-intro" aria-labelledby="services-title">
        <span className="tag">{SERVICES_INTRO.tag}</span>
        <h1 id="services-title">{SERVICES_INTRO.title}</h1>
        <p>{SERVICES_INTRO.text}</p>
      </section>

      {status === 'loading' && (
        <p className="services-state" role="status">
          {SERVICES_TEXT.loading}
        </p>
      )}

      {status === 'error' && (
        <div className="services-state" role="alert">
          <p>{SERVICES_TEXT.error}</p>
          <button type="button" className="btn btn--sm" onClick={() => load()}>
            {SERVICES_TEXT.retry}
          </button>
        </div>
      )}

      {status === 'ready' && services.length === 0 && <p className="services-state">{SERVICES_TEXT.empty}</p>}

      {status === 'ready' && services.length > 0 && (
        <>
          <ServiceFilters categories={filterCategories} active={filter} onChange={setFilter} />

          {/* Скринридер озвучит, сколько услуг осталось после выбора раздела */}
          <p className="visually-hidden" role="status">
            {`Показано: ${visible.length} ${pluralServices(visible.length)}`}
          </p>

          <ul className="service-catalog">
            {visible.map((service) => (
              <li key={service.id}>
                <ServiceItem service={service} tone={toneFor(categories, service.category)} />
              </li>
            ))}
          </ul>
        </>
      )}

      <CtaBanner title={SERVICES_CTA.title} text={SERVICES_CTA.text} button={SERVICES_CTA.button} />
    </div>
  );
}
