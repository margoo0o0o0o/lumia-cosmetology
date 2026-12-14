import { useState } from 'react';
import FilterPills from './FilterPills.jsx';
import ServiceCard from './ServiceCard.jsx';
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
};

export default function ServicesTab({ services, setServices, categories, setCategories, onToast }) {
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [addingCategory, setAddingCategory] = useState(false);
  const [categoryName, setCategoryName] = useState('');

  const filters = [
    { id: 'all', label: `Все услуги (${services.length})` },
    ...categories.map((category) => ({
      id: category.id,
      label: `${category.label} (${services.filter((service) => service.category === category.id).length})`,
    })),
  ];

  const visible = filter === 'all' ? services : services.filter((service) => service.category === filter);
  const currentCategory = categories.find((category) => category.id === filter);

  // Несохранённый черновик новой услуги не должен оставаться в списке, если человек ушёл к другой карточке
  const withoutOtherDrafts = (list, keepId) => list.filter((service) => !service.isDraft || service.id === keepId);

  const startEdit = (id) => {
    setServices((prev) => withoutOtherDrafts(prev, id));
    setEditingId(id);
  };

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

  const saveService = (updated) => {
    const { isDraft, ...clean } = updated;
    setServices((prev) => prev.map((service) => (service.id === clean.id ? clean : service)));
    setEditingId(null);
    // Если раздел услуги сменили, переключаем фильтр, чтобы сохранённая карточка не пропала из списка
    if (filter !== 'all' && clean.category !== filter) setFilter(clean.category);
    onToast(isDraft ? 'Услуга добавлена' : 'Услуга сохранена');
  };

  const cancelEdit = (service) => {
    // Новую услугу, которую так и не сохранили, убираем целиком
    if (service.isDraft) setServices((prev) => prev.filter((item) => item.id !== service.id));
    setEditingId(null);
  };

  const deleteService = (id) => {
    setServices((prev) => prev.filter((service) => service.id !== id));
    onToast('Услуга удалена');
  };

  const addCategory = (event) => {
    event.preventDefault();
    const label = categoryName.trim();
    if (!label) return;
    const category = { id: newId('category'), label };
    setCategories((prev) => [...prev, category]);
    setFilter(category.id);
    setCategoryName('');
    setAddingCategory(false);
    onToast('Раздел добавлен');
  };

  return (
    <>
      <div className="adm-head">
        <h1 id="adm-title">Управление услугами</h1>
      </div>

      <FilterPills label="Разделы услуг" items={filters} active={filter} onChange={setFilter}>
        {!addingCategory && (
          <button type="button" className="adm-pill adm-pill--add" onClick={() => setAddingCategory(true)}>
            + Раздел
          </button>
        )}
      </FilterPills>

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
          <button type="submit" className="btn btn--sm">
            Добавить
          </button>
          <button type="button" className="btn btn--sm btn--outline" onClick={() => setAddingCategory(false)}>
            Отмена
          </button>
        </form>
      )}

      <div className="adm-services-bar">
        <h2>{currentCategory ? `Раздел: ${currentCategory.label}` : 'Все услуги'}</h2>
        <button type="button" className="btn" onClick={addService}>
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
