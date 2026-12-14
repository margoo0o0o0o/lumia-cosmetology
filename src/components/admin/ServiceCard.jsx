import { useState } from 'react';
import AdminField from './AdminField.jsx';
import AdminIcon from './AdminIcons.jsx';
import ConfirmDelete from './ConfirmDelete.jsx';

// Форма редактирования услуги. Правки живут в черновике и попадают в список только после «Сохранить»
function ServiceForm({ service, categories, onSave, onCancel }) {
  const [draft, setDraft] = useState(service);
  const [error, setError] = useState('');

  const set = (key) => (value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    if (key === 'title') setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!draft.title.trim()) {
      setError('Введите название услуги');
      return;
    }
    onSave({ ...draft, title: draft.title.trim() });
  };

  return (
    <form className="adm-service-form" onSubmit={handleSubmit} noValidate>
      <AdminField label="Название услуги" value={draft.title} onChange={set('title')} error={error} autoFocus />

      <div className="adm-row">
        <div className="adm-field">
          <label htmlFor={`cat-${service.id}`}>Раздел</label>
          <select id={`cat-${service.id}`} value={draft.category} onChange={(event) => set('category')(event.target.value)}>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
        <AdminField label="Цена" value={draft.price} onChange={set('price')} placeholder="от 70 BYN" />
      </div>

      <AdminField
        label="Метка (продолжительность или тип)"
        value={draft.label}
        onChange={set('label')}
        placeholder="~60 минут · Деликатное очищение"
      />

      <div className="adm-field">
        <span className="adm-field__title">Галерея (до 3 фото)</span>
        <div className="adm-photos">
          {[1, 2, 3].map((number) => (
            <button key={number} type="button" className="adm-photo" disabled>
              + Фото {number}
            </button>
          ))}
        </div>
        <small className="adm-hint">Загрузка фото заработает после подключения хранилища файлов.</small>
      </div>

      <AdminField label="Описание" value={draft.description} onChange={set('description')} rows={3} />

      <div className="adm-row">
        <AdminField label="Кому подходит процедура" value={draft.forWhom} onChange={set('forWhom')} rows={3} />
        <AdminField label="Что входит в процедуру" value={draft.includes} onChange={set('includes')} rows={3} />
      </div>

      <AdminField label="Как записаться" value={draft.howToBook} onChange={set('howToBook')} rows={2} />

      <div className="adm-row">
        <AdminField label="Хештеги" value={draft.hashtags} onChange={set('hashtags')} />
        <AdminField label="Текст на кнопке" value={draft.buttonText} onChange={set('buttonText')} />
      </div>

      <div className="adm-form-actions">
        <button type="submit" className="btn">
          <AdminIcon name="check" size={18} />
          Сохранить
        </button>
        <button type="button" className="btn btn--outline" onClick={onCancel}>
          Отмена
        </button>
      </div>
    </form>
  );
}

export default function ServiceCard({ service, categories, showCategory, editing, onEdit, onSave, onCancel, onDelete }) {
  const categoryLabel = categories.find((category) => category.id === service.category)?.label;

  if (editing) {
    return (
      <article className="adm-service adm-service--editing" aria-label={`Редактирование: ${service.title || 'новая услуга'}`}>
        <ServiceForm service={service} categories={categories} onSave={onSave} onCancel={onCancel} />
      </article>
    );
  }

  return (
    <article className="adm-service">
      <header className="adm-service__head">
        <div>
          {showCategory && categoryLabel && <span className="adm-badge">{categoryLabel}</span>}
          <h3>{service.title}</h3>
          <p className="adm-service__meta">
            {service.label}
            {service.label && service.price && ' · '}
            <strong>{service.price}</strong>
          </p>
        </div>
        <div className="adm-actions">
          <button
            type="button"
            className="adm-icon-btn"
            aria-label={`Редактировать: ${service.title}`}
            title="Редактировать"
            onClick={onEdit}
          >
            <AdminIcon name="edit" size={18} />
          </button>
          <ConfirmDelete label={service.title} onConfirm={onDelete} />
        </div>
      </header>

      <p className="adm-service__text">{service.description}</p>
      {service.hashtags && <p className="adm-service__tags">{service.hashtags}</p>}
    </article>
  );
}
