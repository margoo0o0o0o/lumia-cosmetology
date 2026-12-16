import { useState } from 'react';
import ConfirmDelete from './ConfirmDelete.jsx';
import ServiceCard from './ServiceCard.jsx';
import { apiRequest } from '../../utils/api.js';
import { newId } from '../../utils/newId.js';
import './ServicesTab.css';

const EMPTY_SERVICE = {
  title: '',
  label: '',
  price: '',
  description: '',
  forWhom: '',
  includes: '',
  howToBook: '',
  hashtags: '',
  buttonText: '',
  photos: [],
};

// поля, которые уходят на сервер 
const PAYLOAD_FIELDS = [
  'category',
  'title',
  'label',
  'price',
  'description',
  'forWhom',
  'includes',
  'howToBook',
  'hashtags',
  'buttonText',
  'photos',
];

// текстовые поля уходят строками, а photos массивом
const toPayload = (service) =>
  Object.fromEntries(
    PAYLOAD_FIELDS.map((key) => [key, key === 'photos' ? (service.photos ?? []) : (service[key] ?? '')]),
  );

export default function ServicesTab({
  services,
  setServices,
  categories,
  setCategories,
  status,
  onReload,
  onToast,
}) {
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [savingId, setSavingId] = useState(null);
  const [addingCategory, setAddingCategory] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [categoryBusy, setCategoryBusy] = useState(false);

  const visible = filter === 'all' ? services : services.filter((service) => service.category === filter);
  const currentCategory = categories.find((category) => category.id === filter);

  // несохранённый черновик новой услуги не должен оставаться в списке, если человек ушёл к другой карточке
  const withoutOtherDrafts = (list, keepId) => list.filter((service) => !service.isDraft || service.id === keepId);

  const startEdit = (id) => {
    setServices((prev) => withoutOtherDrafts(prev, id));
    setEditingId(id);
  };

  // черновик существует только в браузере и попадает в базу после «Сохранить»
  const addService = () => {
    const service = {
      ...EMPTY_SERVICE,
      id: newId('service'),
      category: currentCategory ? currentCategory.id : categories[0].id,
      isDraft: true,
    };
    setServices((prev) => [service, ...withoutOtherDrafts(prev, null)]);
    setEditingId(service.id);
  };

  const saveService = async (updated) => {
    setSavingId(updated.id);
    try {
      // новая услуга создаётся запросом POST, существующая обновляется запросом PUT
      const saved = updated.isDraft
        ? await apiRequest('/api/services', { method: 'POST', body: toPayload(updated) })
        : await apiRequest(`/api/services/${encodeURIComponent(updated.id)}`, {
            method: 'PUT',
            body: toPayload(updated),
          });

      // в список попадает то, что вернул сервер 
      setServices((prev) => prev.map((service) => (service.id === updated.id ? saved : service)));
      setEditingId(null);
      // если раздел услуги сменили, переключаем фильтр, чтобы сохранённая карточка не пропала из списка
      if (filter !== 'all' && saved.category !== filter) setFilter(saved.category);
      onToast(updated.isDraft ? 'Услуга добавлена' : 'Услуга сохранена');
    } catch (error) {
      // форма остаётся открытой, введённые данные не теряются
      onToast(error.message);
    } finally {
      setSavingId(null);
    }
  };

  const cancelEdit = (service) => {
    // новую услугу, которую так и не сохранили, убираем целиком
    if (service.isDraft) setServices((prev) => prev.filter((item) => item.id !== service.id));
    setEditingId(null);
  };

  const deleteService = async (id) => {
    try {
      await apiRequest(`/api/services/${encodeURIComponent(id)}`, { method: 'DELETE' });
      setServices((prev) => prev.filter((service) => service.id !== id));
      onToast('Услуга удалена');
    } catch (error) {
      onToast(error.message);
    }
  };

  const deleteCategory = async (category) => {
    try {
      await apiRequest(`/api/categories/${encodeURIComponent(category.id)}`, { method: 'DELETE' });
      setCategories((prev) => prev.filter((item) => item.id !== category.id));
      // несохранённый черновик услуги из этого раздела тоже пропадает: раздела больше нет
      const draft = services.find((service) => service.isDraft && service.category === category.id);
      if (draft) {
        setServices((prev) => prev.filter((service) => service.id !== draft.id));
        if (editingId === draft.id) setEditingId(null);
      }
      // если удалённый раздел был выбран, возвращаемся ко всем услугам
      if (filter === category.id) setFilter('all');
      onToast('Раздел удалён');
    } catch (error) {
      onToast(error.message);
    }
  };

  const addCategory = async (event) => {
    event.preventDefault();
    const label = categoryName.trim();
    if (!label || categoryBusy) return;

    setCategoryBusy(true);
    try {
      const created = await apiRequest('/api/categories', { method: 'POST', body: { label } });
      setCategories((prev) => [...prev, created]);
      setFilter(created.id);
      setCategoryName('');
      setAddingCategory(false);
      onToast('Раздел добавлен');
    } catch (error) {
      onToast(error.message);
    } finally {
      setCategoryBusy(false);
    }
  };

  if (status !== 'ready') {
    return (
      <>
        <div className="adm-head">
          <h1 id="adm-title">Управление услугами</h1>
        </div>

        {status === 'loading' ? (
          <p className="adm-empty" role="status">
            Загружаем услуги…
          </p>
        ) : (
          <div className="adm-empty" role="alert">
            <p>Не удалось загрузить услуги. Проверьте, что сервер и база данных запущены.</p>
            <button type="button" className="btn btn--sm" onClick={onReload}>
              Повторить
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <div className="adm-head">
        <h1 id="adm-title">Управление услугами</h1>
      </div>

      <div className="adm-pills" role="group" aria-label="Разделы услуг">
        <button type="button" className="adm-pill" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
          {`Все услуги (${services.length})`}
        </button>

        {categories.map((category) => {
          // Считаем только услуги из базы: черновик в браузере раздел не занимает
          const used = services.filter((service) => !service.isDraft && service.category === category.id).length;

          return (
            <span key={category.id} className="adm-pill-group">
              <button
                type="button"
                className="adm-pill"
                aria-pressed={filter === category.id}
                onClick={() => setFilter(category.id)}
              >
                {`${category.label} (${services.filter((service) => service.category === category.id).length})`}
              </button>
              <ConfirmDelete
                label={`раздел «${category.label}»`}
                disabledReason={used > 0 ? 'В разделе есть услуги: сначала удалите их или перенесите' : undefined}
                onConfirm={() => deleteCategory(category)}
              />
            </span>
          );
        })}

        {!addingCategory && (
          <button type="button" className="adm-pill adm-pill--add" onClick={() => setAddingCategory(true)}>
            + Раздел
          </button>
        )}
      </div>

      {addingCategory && (
        <form className="adm-category-form" onSubmit={addCategory}>
          <label htmlFor="adm-category-name">Название нового раздела</label>
          <input
            id="adm-category-name"
            className="adm-cell-input"
            value={categoryName}
            onChange={(event) => setCategoryName(event.target.value)}
            autoFocus
          />
          <button type="submit" className="btn btn--sm" disabled={categoryBusy}>
            {categoryBusy ? 'Добавляем…' : 'Добавить'}
          </button>
          <button
            type="button"
            className="btn btn--sm btn--outline"
            disabled={categoryBusy}
            onClick={() => setAddingCategory(false)}
          >
            Отмена
          </button>
        </form>
      )}

      <div className="adm-services-bar">
        <h2>{currentCategory ? `Раздел: ${currentCategory.label}` : 'Все услуги'}</h2>
        <button
          type="button"
          className="btn"
          onClick={addService}
          disabled={categories.length === 0}
          title={categories.length === 0 ? 'Сначала добавьте раздел' : undefined}
        >
          + Добавить услугу
        </button>
      </div>

      {visible.length === 0 ? (
        <p className="adm-empty">В этом разделе пока нет услуг. Добавьте первую кнопкой выше.</p>
      ) : (
        <ul className="adm-services">
          {visible.map((service) => (
            <li key={service.id}>
              <ServiceCard
                service={service}
                categories={categories}
                showCategory={filter === 'all'}
                editing={editingId === service.id}
                saving={savingId === service.id}
                onEdit={() => startEdit(service.id)}
                onSave={saveService}
                onCancel={() => cancelEdit(service)}
                onDelete={() => deleteService(service.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
