// область role="status" есть в разметке всегда: текст в ней появляется и озвучивается скринридером
export default function Toast({ message }) {
  return (
    <div className={`ct-toast${message ? ' is-visible' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
