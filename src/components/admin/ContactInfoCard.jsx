import AdminField from './AdminField.jsx';

export default function ContactInfoCard({ contacts, setContacts }) {
  const set = (key) => (value) => setContacts((prev) => ({ ...prev, [key]: value }));

  return (
    <section className="adm-card" aria-labelledby="adm-contacts-main">
      <h2 id="adm-contacts-main">Основные контакты</h2>
      <div className="adm-row">
        <AdminField label="Телефон" type="tel" value={contacts.phone} onChange={set('phone')} autoComplete="off" />
        <AdminField label="Email" type="email" value={contacts.email} onChange={set('email')} autoComplete="off" />
      </div>
      <div className="adm-row">
        <AdminField label="Instagram" value={contacts.instagram} onChange={set('instagram')} />
        <AdminField label="Адрес" value={contacts.address} onChange={set('address')} />
      </div>
    </section>
  );
}
