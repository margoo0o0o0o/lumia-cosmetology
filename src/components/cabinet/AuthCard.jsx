import './AuthCard.css';

// карточка для страниц входа и регистрации
export default function AuthCard({ title, lead, footer, children }) {
  return (
    <div className="container">
      <section className="auth-card" aria-labelledby="auth-title">
        <h1 id="auth-title">{title}</h1>
        {lead && <p className="auth-card__lead">{lead}</p>}
        {children}
        {footer && <p className="auth-card__footer">{footer}</p>}
      </section>
    </div>
  );
}
