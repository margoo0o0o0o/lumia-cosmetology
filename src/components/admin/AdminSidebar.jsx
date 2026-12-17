import { Link } from 'react-router-dom';
import AdminIcon from './AdminIcons.jsx';
import './AdminSidebar.css';

export default function AdminSidebar({ tabs, active, onChange, onLogout }) {
  return (
    <aside className="adm-side">
      <Link className="adm-logo" to="/">
        Lumia<span>Admin</span>
      </Link>

      <nav className="adm-nav" aria-label="Разделы админ-панели">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className="adm-nav__item"
            aria-current={tab.id === active ? 'page' : undefined}
            onClick={() => onChange(tab.id)}
          >
            <AdminIcon name={tab.icon} />
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="adm-side__footer">
        <Link to="/">
          <AdminIcon name="home" size={16} />
          На сайт
        </Link>
        <button type="button" className="adm-side__exit" onClick={onLogout}>
          <AdminIcon name="logout" size={16} />
          Выйти
        </button>
      </div>
    </aside>
  );
}
