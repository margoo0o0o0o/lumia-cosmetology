import { NavLink } from 'react-router-dom';

export default function SiteLink({
  to,
  ready = false,
  end = false,
  className = '',
  onClick,
  children,
  ...rest
}) {
  if (!ready) {
    return (
      <a className={`${className} is-disabled`.trim()} aria-disabled="true" {...rest}>
        {children}
      </a>
    );
  }

  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) => [className, isActive ? 'is-active' : ''].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </NavLink>
  );
}