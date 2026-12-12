import { useEffect } from 'react';
import BookingForm from '../components/contacts/BookingForm.jsx';
import ContactCards from '../components/contacts/ContactCards.jsx';
import WorkHours from '../components/contacts/WorkHours.jsx';
import MapBlock from '../components/contacts/MapBlock.jsx';
import Faq from '../components/contacts/Faq.jsx';
import Toast from '../components/contacts/Toast.jsx';
import { useToast } from '../components/contacts/useToast.js';
import { CONTACTS_INTRO } from '../data/contacts.js';
import '../components/contacts/Contacts.css';

export default function Contacts() {
  const toast = useToast();
  const [titleStart, titleAccent] = CONTACTS_INTRO.title;

  useEffect(() => {
    document.title = 'Контакты · Lumia';
  }, []);

  return (
    <div className="container contacts">
      <section className="ct-top" aria-labelledby="contacts-title">
        <span className="tag">{CONTACTS_INTRO.tag}</span>
        <h1 id="contacts-title">
          {titleStart}
          <em>{titleAccent}</em>
        </h1>
        <p className="ct-top__lead">{CONTACTS_INTRO.lead}</p>
      </section>

      <div className="ct-grid">
        <BookingForm onToast={toast.show} />

        <aside className="ct-side" aria-label="Контакты и часы приёма">
          <ContactCards onToast={toast.show} />
          <WorkHours />
        </aside>
      </div>

      <MapBlock />
      <Faq />

      <Toast message={toast.message} />
    </div>
  );
}
