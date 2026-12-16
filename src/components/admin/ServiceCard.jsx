import { useRef, useState } from 'react';
import AdminField from './AdminField.jsx';
import AdminIcon from './AdminIcons.jsx';
import ConfirmDelete from './ConfirmDelete.jsx';
import { uploadPhoto } from '../../utils/api.js';
import { compactSlots, toSlots, validatePhotoFile, withSlot } from '../../utils/photoSlots.js';

// форма редактирования услуги. Правки живут в черновике и попадают в список только после «Сохранить»
function ServiceForm({ service, categories, saving, onSave, onCancel }) {
  const [draft, setDraft] = useState(service);
  const [error, setError] = useState('');
  // три ячейки для фото: путь к загруженному файлу или null, если ячейка пустая
  const [slots, setSlots] = useState(() => toSlots(service.photos));
  const [uploadingIndex, setUploadingIndex] = useState(null);
  const [photoError, setPhotoError] = useState('');
  const fileInput = useRef(null);
  const targetSlot = useRef(0);

  const set = (key) => (value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    if (key === 'title') setError('');
  };

  // кнопка «+ Фото N» запоминает ячейку и открывает выбор файла
  const pickFile = (index) => {
    targetSlot.current = index;
    setPhotoError('');
    fileInput.current?.click();
  };

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    // сбрасываем выбор, чтобы тот же файл можно было выбрать повторно
    event.target.value = '';
    if (!file) return;

    const problem = validatePhotoFile(file);
    if (problem) {
      setPhotoError(problem);
      return;
    }

    const index = targetSlot.current;
    setUploadingIndex(index);
    try {
      // сервер сохраняет файл и возвращает путь, который попадёт в массив photos услуги
      const { path } = await uploadPhoto(file);
      setSlots((prev) => withSlot(prev, index, path));
    } catch (uploadError) {
      setPhotoError(uploadError.message);
    } finally {
      setUploadingIndex(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // пока фото грузится, сохранять нельзя: оно не попало бы в услугу
    if (saving || uploadingIndex !== null) return;
    if (!draft.title.trim()) {
      setError('Введите название услуги');
      return;
    }
    onSave({ ...draft, title: draft.title.trim(), photos: compactSlots(slots) });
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
        <span className="adm-field__title" id={`photos-${service.id}`}>
          Галерея (до 3 фото)
        </span>
        <ul className="adm-photos" aria-labelledby={`photos-${service.id}`}>
          {slots.map((photo, index) => (
            <li key={index} className="adm-photo-slot">
              {photo ? (
                <>
                  <img className="adm-photo-img" src={photo} alt={`Фото ${index + 1} услуги`} width="96" height="96" />
                  <button
                    type="button"
                    className="adm-photo-remove"
                    aria-label={`Удалить фото ${index + 1}`}
                    onClick={() => setSlots((prev) => withSlot(prev, index, null))}
                  >
                    <AdminIcon name="close" size={14} />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="adm-photo"
                  disabled={uploadingIndex !== null}
                  onClick={() => pickFile(index)}
                >
                  {uploadingIndex === index ? 'Загрузка…' : `+ Фото ${index + 1}`}
                </button>
              )}
            </li>
          ))}
        </ul>
        <input
          ref={fileInput}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          onChange={handleFile}
        />
        <small className="adm-hint">JPG, PNG или WebP, до 5 МБ. Фото сохраняется вместе с услугой.</small>
        {photoError && (
          <small className="adm-error" role="alert">
            {photoError}
          </small>
        )}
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
        <button type="submit" className="btn" disabled={saving || uploadingIndex !== null}>
          <AdminIcon name="check" size={18} />
          {saving ? 'Сохраняем…' : 'Сохранить'}
        </button>
        <button type="button" className="btn btn--outline" disabled={saving} onClick={onCancel}>
          Отмена
        </button>
      </div>
    </form>
  );
}

export default function ServiceCard({
  service,
  categories,
  showCategory,
  editing,
  saving,
  onEdit,
  onSave,
  onCancel,
  onDelete,
}) {
  const categoryLabel = categories.find((category) => category.id === service.category)?.label;

  if (editing) {
    return (
      <article className="adm-service adm-service--editing" aria-label={`Редактирование: ${service.title || 'новая услуга'}`}>
        <ServiceForm service={service} categories={categories} saving={saving} onSave={onSave} onCancel={onCancel} />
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

      {service.photos?.length > 0 && (
        <ul className="adm-service__thumbs" aria-label="Фото услуги">
          {service.photos.map((photo, index) => (
            <li key={photo}>
              <img src={photo} alt={`Фото ${index + 1}: ${service.title}`} width="56" height="56" loading="lazy" />
            </li>
          ))}
        </ul>
      )}

      <p className="adm-service__text">{service.description}</p>
      {service.hashtags && <p className="adm-service__tags">{service.hashtags}</p>}
    </article>
  );
}
