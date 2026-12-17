import { useState } from 'react';
import { RECORD_STATUSES } from '../../data/adminMock.js';
import { apiRequest } from '../../utils/api.js';
import { formatDateShort } from '../../utils/format.js';
import './RecordsTab.css';

const statusClass = (status) =>
  status === 'confirmed' || status === 'done' ? ' adm-badge--ok' : status === 'cancelled' ? ' adm-badge--warn' : '';

export default function RecordsTab({ records, setRecords, status, onReload, onToast }) {
  const [busyId, setBusyId] = useState(null);

  const changeStatus = async (id, newStatus) => {
    setBusyId(id);
    try {
      const saved = await apiRequest(`/api/admin/bookings/${id}`, { method: 'PATCH', body: { status: newStatus } });
      setRecords((prev) => prev.map((record) => (record.id === id ? saved : record)));
      onToast('Статус записи обновлён');
    } catch (error) {
      onToast(error.message);
    } finally {
      setBusyId(null);
    }
  };

  const newCount = records.filter((record) => record.status === 'new').length;

  const header = (
    <div className="adm-head">
      <h1 id="adm-title">Записи клиентов</h1>
      {status === 'ready' && (
        <p>Новых заявок: {newCount}. Заявки приходят из формы на странице «Контакты».</p>
      )}
    </div>
  );

  if (status === 'loading') {
    return (
      <>
        {header}
        <p className="adm-empty" role="status">
          Загружаем записи…
        </p>
      </>
    );
  }

  if (status === 'error') {
    return (
      <>
        {header}
        <div className="adm-empty" role="alert">
          <p>Не удалось загрузить записи. Проверьте, что сервер запущен и вы вошли как администратор.</p>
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

      {records.length === 0 ? (
        <p className="adm-empty">Записей пока нет.</p>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table adm-records">
            <caption className="visually-hidden">Записи клиентов</caption>
            <thead>
              <tr>
                <th scope="col">Клиент</th>
                <th scope="col">Услуга</th>
                <th scope="col">Дата и время</th>
                <th scope="col">Комментарий</th>
                <th scope="col">Статус</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  <td data-label="Клиент">
                    <strong>{record.client}</strong>
                    <br />
                    <a href={`tel:${record.phone.replace(/[^\d+]/g, '')}`}>{record.phone}</a>
                  </td>
                  <td data-label="Услуга">{record.service}</td>
                  <td data-label="Дата и время">
                    {formatDateShort(record.date)}, {record.time}
                  </td>
                  <td data-label="Комментарий">{record.comment || '—'}</td>
                  <td data-label="Статус">
                    <span className={`adm-badge${statusClass(record.status)}`}>
                      {RECORD_STATUSES.find((item) => item.id === record.status).label}
                    </span>
                    <select
                      className="adm-cell-input adm-records__select"
                      aria-label={`Изменить статус записи: ${record.client}`}
                      value={record.status}
                      disabled={busyId === record.id}
                      onChange={(event) => changeStatus(record.id, event.target.value)}
                    >
                      {RECORD_STATUSES.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
