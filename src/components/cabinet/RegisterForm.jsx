import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth.js';
import { safeRedirect, validateRegister } from '../../utils/authValidation.js';
import { formatPhone } from '../../utils/phone.js';
import './AuthCard.css';

export default function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ name: '', phone: '', email: '', password: '' });
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const found = validateRegister(values);
  const errors = Object.fromEntries(Object.entries(found).filter(([key]) => touched[key]));

  const setValue = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setServerError('');
  };
  const touch = (key) => () => setTouched((prev) => ({ ...prev, [key]: true }));

  const handlePhone = (event) => setValue('phone', formatPhone(event.target.value).text);
  const handlePhoneFocus = () => {
    if (!values.phone) setValue('phone', '+375 (');
  };
  const handlePhoneBlur = () => {
    if (values.phone.replace(/\D/g, '').length <= 3) setValue('phone', '');
    setTouched((prev) => ({ ...prev, phone: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    if (Object.keys(found).length > 0) {
      setTouched({ name: true, phone: true, email: true, password: true });
      return;
    }

    setSubmitting(true);
    setServerError('');
    try {
      await register({
        name: values.name.trim(),
        phone: values.phone,
        email: values.email.trim(),
        password: values.password,
      });
      navigate(safeRedirect(location.state?.from), { replace: true });
    } catch (error) {
      setServerError(error.message);
      setSubmitting(false);
    }
  };

  const describe = (key) => (errors[key] ? `reg-${key}-error` : undefined);

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="auth-field">
        <label htmlFor="reg-name">Имя</label>
        <input
          id="reg-name"
          type="text"
          name="name"
          autoComplete="name"
          maxLength={60}
          value={values.name}
          onChange={(event) => setValue('name', event.target.value)}
          onBlur={touch('name')}
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={describe('name')}
        />
        {errors.name && <small id="reg-name-error">{errors.name}</small>}
      </div>

      <div className="auth-field">
        <label htmlFor="reg-phone">Телефон</label>
        <input
          id="reg-phone"
          type="tel"
          name="phone"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+375 (29) 000-00-00"
          value={values.phone}
          onChange={handlePhone}
          onFocus={handlePhoneFocus}
          onBlur={handlePhoneBlur}
          aria-invalid={errors.phone ? 'true' : undefined}
          aria-describedby={describe('phone')}
        />
        {errors.phone && <small id="reg-phone-error">{errors.phone}</small>}
      </div>

      <div className="auth-field">
        <label htmlFor="reg-email">Email</label>
        <input
          id="reg-email"
          type="email"
          name="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) => setValue('email', event.target.value)}
          onBlur={touch('email')}
          aria-invalid={errors.email ? 'true' : undefined}
          aria-describedby={describe('email')}
        />
        {errors.email && <small id="reg-email-error">{errors.email}</small>}
      </div>

      <div className="auth-field">
        <label htmlFor="reg-password">Пароль</label>
        <input
          id="reg-password"
          type={showPassword ? 'text' : 'password'}
          name="password"
          autoComplete="new-password"
          value={values.password}
          onChange={(event) => setValue('password', event.target.value)}
          onBlur={touch('password')}
          aria-invalid={errors.password ? 'true' : undefined}
          aria-describedby={[describe('password'), 'reg-password-hint'].filter(Boolean).join(' ')}
        />
        <small id="reg-password-hint" className="auth-hint">
          Не короче 8 символов
        </small>
        {errors.password && <small id="reg-password-error">{errors.password}</small>}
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
        {submitting ? 'Создаём кабинет…' : 'Зарегистрироваться'}
      </button>
    </form>
  );
}
