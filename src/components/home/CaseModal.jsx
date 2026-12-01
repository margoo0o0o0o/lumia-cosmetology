import { useEffect, useRef } from 'react';
import SiteLink from '../SiteLink/SiteLink.jsx';
import { CONTACTS, SERVICES } from '../../data/home.js';

export default function CaseModal({ item, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) dialog.showModal();
    if (!item && dialog.open) dialog.close();
  }, [item]);

  const modal = item?.modal;
  const cover = item?.images[0];

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="case-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {modal && (
        <>
          <div className="modal__head">
            <img src={cover.src} alt={cover.alt} />
            <button type="button" className="modal__close" aria-label="Закрыть" onClick={onClose}>
              ✕
            </button>
          </div>

          <div className="modal__body">
            <span className="tag">Подробный разбор</span>
            <h3 id="case-modal-title" className="modal__title">
              {modal.title}
            </h3>
            <p>{modal.text}</p>

            <div className="modal__box">
              <h4>{modal.boxTitle}</h4>
              <ul>
                {modal.items.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>

            <div className="modal__actions">
              <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn">
                {modal.cta}
              </SiteLink>
              <SiteLink to={SERVICES.to} ready={SERVICES.ready} className="btn btn--outline">
                Услуги и цены
              </SiteLink>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}