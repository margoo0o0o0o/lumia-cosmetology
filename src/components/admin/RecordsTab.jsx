import { RECORD_STATUSES } from '../../data/adminMock.js';
import './RecordsTab.css';

const formatDate = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'short' });

const statusClass = (status) =>
  status === 'confirmed' || status === 'done' ? ' adm-badge--ok' : status === 'cancelled' ? ' adm-badge--warn' : '';

export default function RecordsTab({ records, setRecords, services, onToast }) {
  const serviceTitle = (id) => services.find((service) => service.id === id)?.title ?? 'Услуга удалена';

  const changeStatus = (id, status) => {
    setRecords((prev) => prev.map((record) => (record.id === id ? { ...record, status } : record)));
    onToast('Статус записи обновлён');
  };

  const newCount = records.filter((record) => record.status === 'new').length;

  return (
    <>
      <div className="adm-head">
        <h1 id="adm-title">Записи клиентов</h1>
        <p>
          Новых заявок: {newCount}. Календарь и подтверждение по расписанию появятся, когда подключится сервер.
        </p>
      </div>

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
                  <td data-label="Услуга">{serviceTitle(record.serviceId)}</td>
                  <td data-label="Дата и время">
                    {formatDate(record.date)}, {record.time}
                  </td>
                  <td data-label="Комментарий">{record.comment || '—'}</td>
                  <td data-label="Статус">
                    <span className={`adm-badge${statusClass(record.status)}`}>
                      {RECORD_STATUSES.find((status) => status.id === record.status).label}
                    </span>
                    <select
                      className="adm-cell-input adm-records__select"
                      aria-label={`Изменить статус записи: ${record.client}`}
                      value={record.status}
                      onChange={(event) => changeStatus(record.id, event.target.value)}
                    >
                      {RECORD_STATUSES.map((status) => (
                        <option key={status.id} value={status.id}>
                          {status.label}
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
