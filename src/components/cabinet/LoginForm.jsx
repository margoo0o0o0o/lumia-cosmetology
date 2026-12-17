import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth.js';
import { safeRedirect, validateLogin } from '../../utils/authValidation.js';
import './AuthCard.css';

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const found = validateLogin(values);
  const errors = Object.fromEntries(Object.entries(found).filter(([key]) => touched[key]));

  const setValue = (key) => (event) => {
    setValues((prev) => ({ ...prev, [key]: event.target.value }));
    setServerError('');
  };
  const touch = (key) => () => setTouched((prev) => ({ ...prev, [key]: true }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    if (Object.keys(found).length > 0) {
      setTouched({ email: true, password: true });
      return;
    }

    setSubmitting(true);
    setServerError('');
    try {
      await login(values.email.trim(), values.password);
      // Возвращаем туда, откуда человека отправили на вход (например, на страницу контактов)
      navigate(safeRedirect(location.state?.from), { replace: true });
    } catch (error) {
      setServerError(error.message);
      setSubmitting(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="auth-field">
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          name="email"
          autoComplete="username"
          value={values.email}
          onChange={setValue('email')}
          onBlur={touch('email')}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={errors.email ? 'login-email-error' : undefined}
        />
        {errors.email && <small id="login-email-error">{errors.email}</small>}
      </div>

      <div className="auth-field">
        <label htmlFor="login-password">Пароль</label>
        <input
          id="login-password"
          type={showPassword ? 'text' : 'password'}
          name="password"
          autoComplete="current-password"
          value={values.password}
          onChange={setValue('password')}
          onBlur={touch('password')}
          aria-invalid={errors.password ? 'true' : undefined}
          aria-describedby={errors.password ? 'login-password-error' : undefined}
        />
        {errors.password && <small id="login-password-error">{errors.password}</small>}
      </div>

      <label className="auth-show">
        <input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} />
        Показать пароль
      </label>

      {serverError && (
        <p className="auth-error" role="alert">
          {serverError}
        </p>
      )}

      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? 'Входим…' : 'Войти'}
      </button>
    </form>
  );
}
