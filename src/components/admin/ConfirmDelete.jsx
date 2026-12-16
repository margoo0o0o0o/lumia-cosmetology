import { useEffect, useRef, useState } from 'react';
import AdminIcon from './AdminIcons.jsx';

// кнопка удаления с подтверждением на месте: случайный клик ничего не удаляет.
export default function ConfirmDelete({ label, onConfirm, disabledReason }) {
  const [confirming, setConfirming] = useState(false);
  const triggerRef = useRef(null);
  const cancelRef = useRef(null);
  const wasConfirming = useRef(false);

  // фокус переходит на «Отмена» при открытии и возвращается на корзину при закрытии
  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
    else if (wasConfirming.current) triggerRef.current?.focus();
    wasConfirming.current = confirming;
  }, [confirming]);

  if (confirming) {
    return (
      <span className="adm-confirm" role="group" aria-label={`Подтвердите удаление: ${label}`}>
        <span className="adm-confirm__text">Удалить?</span>
        <button type="button" className="adm-confirm__yes" onClick={onConfirm}>
          Да
        </button>
        <button type="button" className="adm-confirm__no" ref={cancelRef} onClick={() => setConfirming(false)}>
          Отмена
        </button>
      </span>
    );
  }

  return (
    <button
      type="button"
      ref={triggerRef}
      className="adm-icon-btn adm-icon-btn--danger"
      aria-label={disabledReason ? `Удалить: ${label}. ${disabledReason}` : `Удалить: ${label}`}
      title={disabledReason || 'Удалить'}
      disabled={Boolean(disabledReason)}
      onClick={() => setConfirming(true)}
    >
      <AdminIcon name="trash" size={18} />
    </button>
  );
}
