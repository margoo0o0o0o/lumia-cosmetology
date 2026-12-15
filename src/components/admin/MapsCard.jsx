import AdminField from './AdminField.jsx';

export default function MapsCard({ maps, setMaps }) {
  const set = (key) => (value) => setMaps((prev) => ({ ...prev, [key]: value }));

  return (
    <section className="adm-card" aria-labelledby="adm-maps-title">
      <h2 id="adm-maps-title">Карты и как найти</h2>

      <div className="adm-row">
        <AdminField label="Ссылка Google Maps" type="url" value={maps.google} onChange={set('google')} />
        <AdminField label="Ссылка Яндекс Карты" type="url" value={maps.yandex} onChange={set('yandex')} />
      </div>
      <AdminField label="Ссылка 2ГИС" type="url" value={maps.twogis} onChange={set('twogis')} />

      <div className="adm-row adm-row--3">
        <AdminField label="Номер дома" value={maps.house} onChange={set('house')} />
        <AdminField label="Этаж" value={maps.floor} onChange={set('floor')} />
        <AdminField label="Кабинет" value={maps.office} onChange={set('office')} />
      </div>
    </section>
  );
}
