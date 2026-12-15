import { useState } from 'react';
import ContactInfoCard from './ContactInfoCard.jsx';
import WorkDays from './WorkDays.jsx';
import SlotsEditor from './SlotsEditor.jsx';
import MapsCard from './MapsCard.jsx';
import './ContactsTab.css';

export default function ContactsTab({
  contacts,
  setContacts,
  schedule,
  setSchedule,
  maps,
  setMaps,
  onToast,
}) {
  // Выбранный день: по нему показываются слоты
  const [selectedId, setSelectedId] = useState(schedule[0].id);
  const selectedDay = schedule.find((day) => day.id === selectedId) ?? schedule[0];

  const setSlots = (slots) =>
    setSchedule((prev) => prev.map((day) => (day.id === selectedDay.id ? { ...day, slots } : day)));

  return (
    <>
      <div className="adm-head">
        <h1 id="adm-title">Контакты и расписание</h1>
      </div>

      <ContactInfoCard contacts={contacts} setContacts={setContacts} />
      <WorkDays
        schedule={schedule}
        setSchedule={setSchedule}
        selectedId={selectedDay.id}
        onSelect={setSelectedId}
        onToast={onToast}
      />
      <SlotsEditor day={selectedDay} onChange={setSlots} />
      <MapsCard maps={maps} setMaps={setMaps} />
    </>
  );
}
