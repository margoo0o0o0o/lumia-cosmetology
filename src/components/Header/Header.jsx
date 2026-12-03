import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SiteLink from '../SiteLink/SiteLink.jsx';
import SearchDialog from '../SearchDialog/SearchDialog.jsx';
import { NAV_ITEMS, CTA } from '../../data/navigation.js';
import './Header.css';

export default function Header() {
  const { pathname } = useLocation();
  const burgerRef = useRef(null);
  const navRef = useRef(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Храним путь, на котором открыли меню.
  // Меню открыто, пока мы остаёмся на этой странице;
  // при переходе путь меняется, и меню закрывается без useEffect.
  const [menuPath, setMenuPath] = useState(null);
  const menuOpen = menuPath === pathname;

  const closeMenu = () => setMenuPath(null);
  const toggleMenu = () => setMenuPath(menuOpen ? null : pathname);

  // Esc закрывает меню и возвращает фокус на кнопку-бургер
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuPath(null);
        burgerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // При открытии меню переносим фокус на первую активную ссылку,
  // чтобы с клавиатуры не приходилось возвращаться назад
  useEffect(() => {
    if (menuOpen) {
      navRef.current?.querySelector('a[href]')?.focus();
    }
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link className="logo" to="/" aria-label="Lumia — на главную">
          Lumia
          <span>Косметология · Гродно</span>
        </Link>

        <nav
          ref={navRef}
          id="main-nav"
          className={`nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Основная навигация"
        >
          <ul className="nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <SiteLink
                  to={item.to}
                  ready={item.ready}
                  end={item.end}
                  className="nav__link"
                  onClick={closeMenu}
                >
                  {item.label}
                </SiteLink>
              </li>
            ))}
            <li className="nav__cta-mobile">
              <SiteLink
                to={CTA.to}
                ready={CTA.ready}
                className="btn"
                onClick={closeMenu}
              >
                {CTA.label}
              </SiteLink>
            </li>
          </ul>
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Поиск по сайту"
            aria-haspopup="dialog"
            onClick={() => setSearchOpen(true)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <SiteLink to={CTA.to} ready={CTA.ready} className="btn btn--sm header__cta">
            {CTA.label}
          </SiteLink>

          <button
            ref={burgerRef}
            type="button"
            className="icon-btn burger"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={toggleMenu}
          >
            <span className="burger__lines" aria-hidden="true" />
          </button>
        </div>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}