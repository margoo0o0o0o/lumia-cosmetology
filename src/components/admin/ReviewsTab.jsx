import { useState } from 'react';
import FilterPills from './FilterPills.jsx';
import ReviewRow from './ReviewRow.jsx';
import { apiRequest } from '../../utils/api.js';
import './ReviewsTab.css';

export default function ReviewsTab({ reviews, setReviews, services, status, onReload, onToast }) {
  const [filter, setFilter] = useState('all');
  const [busyId, setBusyId] = useState(null);

  const count = (value) => reviews.filter((review) => review.status === value).length;
  const filters = [
    { id: 'all', label: `Все (${reviews.length})` },
    { id: 'pending', label: `На модерации (${count('pending')})` },
    { id: 'published', label: `Опубликованные (${count('published')})` },
  ];

  const visible = filter === 'all' ? reviews : reviews.filter((review) => review.status === filter);

  const patch = async (id, changes, message) => {
    setBusyId(id);
    try {
      const saved = await apiRequest(`/api/admin/reviews/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: changes,
      });
      setReviews((prev) => prev.map((review) => (review.id === id ? saved : review)));
      onToast(message);
    } catch (error) {
      onToast(error.message);
    } finally {
      setBusyId(null);
    }
  };

  const togglePublish = (review) => {
    const published = review.status === 'published';
    patch(
      review.id,
      { status: published ? 'pending' : 'published' },
      published ? 'Отзыв снят с публикации' : 'Отзыв опубликован',
    );
  };

  const remove = async (id) => {
    try {
      await apiRequest(`/api/admin/reviews/${encodeURIComponent(id)}`, { method: 'DELETE' });
      setReviews((prev) => prev.filter((review) => review.id !== id));
      onToast('Отзыв удалён');
    } catch (error) {
      onToast(error.message);
    }
  };

  const header = (
    <div className="adm-head">
      <h1 id="adm-title">Отзывы клиентов</h1>
      <p>Новые отзывы приходят на модерацию. На сайте показываются только опубликованные.</p>
    </div>
  );

  if (status === 'loading') {
    return (
      <>
        {header}
        <p className="adm-empty" role="status">
          Загружаем отзывы…
        </p>
      </>
    );
  }

  if (status === 'error') {
    return (
      <>
        {header}
        <div className="adm-empty" role="alert">
          <p>Не удалось загрузить отзывы. Проверьте, что сервер запущен и вы вошли как администратор.</p>
          <button type="button" className="btn btn--sm" onClick={onReload}>
            Повторить
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      {header}

      <FilterPills label="Фильтр отзывов по статусу" items={filters} active={filter} onChange={setFilter} />

      {visible.length === 0 ? (
        <p className="adm-empty">В этой группе отзывов нет.</p>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table adm-reviews">
            <caption className="visually-hidden">Отзывы клиентов</caption>
            <thead>
              <tr>
                <th scope="col">Имя</th>
                <th scope="col">Подпись под именем</th>
                <th scope="col">Услуга</th>
                <th scope="col">Текст отзыва</th>
                <th scope="col">Статус</th>
                <th scope="col">Действия</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((review) => (
                <ReviewRow
                  key={review.id}
                  review={review}
                  services={services}
                  busy={busyId === review.id}
                  onSave={(draft) => patch(review.id, draft, 'Изменения сохранены')}
                  onTogglePublish={() => togglePublish(review)}
                  onDelete={() => remove(review.id)}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
