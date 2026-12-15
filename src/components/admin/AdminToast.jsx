// Область role="status" есть в разметке всегда: текст в ней появляется и озвучивается скринридером
export default function AdminToast({ message }) {
  return (
    <div className={`adm-toast${message ? ' is-visible' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
