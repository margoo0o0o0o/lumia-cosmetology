import { useEffect, useMemo, useRef, useState } from 'react';
import SiteLink from '../SiteLink/SiteLink.jsx';
import { SEARCH_INDEX } from '../../data/searchIndex.js';
import './SearchDialog.css';

export default function SearchDialog({ open, onClose }) {
  const dialogRef = useRef(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return null;
    return SEARCH_INDEX.filter(
      (p) => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    );
  }, [query]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="search"
      aria-label="Поиск по сайту"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="search__box">
        <div className="search__field">
          <label htmlFor="site-search" className="visually-hidden">Поиск по сайту</label>
          <input
            id="site-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например, «розацея» или «контакты»"
            autoComplete="off"
          />
          <button type="button" className="search__close" aria-label="Закрыть поиск" onClick={handleClose}>
            ✕
          </button>
        </div>

        <div className="search__results" aria-live="polite">
          {results === null && <p className="search__hint">Начните вводить запрос…</p>}
          {results && results.length === 0 && (
            <p className="search__hint">Ничего не найдено. Попробуйте другой запрос.</p>
          )}
          {results && results.length > 0 && (
            <ul>
              {results.map((page) => (
                <li key={page.title}>
                  <SiteLink to={page.to} ready={page.ready} className="search__item" onClick={handleClose}>
                    <b>{page.title}</b>
                    <span>{page.desc}</span>
                  </SiteLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}