import { useId, useState } from 'react';
import { COUNTRY_OPTIONS, changePhoneCode, changePhoneNumber } from '../utils/authForms.js';
import './AuthFields.css';
export function AuthNotice({ children, type = 'error' }) {
  if (!children) return null;
  return <p className={`ecm-auth-notice ecm-auth-notice--${type}`} role={type === 'error' ? 'alert' : 'status'}>{children}</p>;
}
export function AuthField({ label, value, onChange, type = 'text', error, hint, readOnly = false, disabled = false, placeholder, autoComplete, maxLength }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return <div className="ecm-auth-field">
    <label htmlFor={id}>{label}</label>
    <div className={`ecm-auth-control${error ? ' ecm-auth-control--invalid' : ''}${readOnly ? ' ecm-auth-control--readonly' : ''}`}>
      <input id={id} type={type === 'password' && visible ? 'text' : type} value={value} onChange={e => onChange?.(e.target.value)} readOnly={readOnly} disabled={disabled} placeholder={placeholder} autoComplete={autoComplete} maxLength={maxLength} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}/>
      {type === 'password' && <button type="button" className="ecm-auth-eye" aria-label={`${visible ? 'Ocultar' : 'Mostrar'} ${label.toLowerCase()}`} aria-pressed={visible} disabled={disabled} onClick={() => setVisible(v => !v)}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>{visible && <path d="m3 3 18 18"/>}</svg></button>}
      {readOnly && <span className="ecm-auth-lock" aria-hidden="true">🔒</span>}
    </div>
    {error && <span id={`${id}-error`} className="ecm-auth-field-error">{error}</span>}
    {hint && <small id={`${id}-hint`}>{hint}</small>}
  </div>;
}
export function AuthSelect({ label, value, options, onChange, disabled = false, error }) {
  const id = useId();
  return <div className="ecm-auth-field"><label htmlFor={id}>{label}</label><select id={id} className={`ecm-auth-select${error ? ' ecm-auth-control--invalid' : ''}`} value={value} onChange={e => onChange(e.target.value)} disabled={disabled} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}>{options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select>{error && <span id={`${id}-error`} className="ecm-auth-field-error">{error}</span>}</div>;
}
export function PhoneField({ label, value, onChange, error, disabled = false, optional = false }) {
  const id = useId();
  return <div className="ecm-auth-field"><label htmlFor={id}>{label}</label>
    <div className="ecm-auth-phone"><select aria-label={`Código de país de ${label}`} className="ecm-auth-select" value={value.code} onChange={e => onChange(changePhoneCode(value, e.target.value))} disabled={disabled}>{COUNTRY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
      <div className={`ecm-auth-control${error ? ' ecm-auth-control--invalid' : ''}`}><input id={id} type="tel" autoComplete="tel" value={value.number} onChange={e => onChange(changePhoneNumber(value, e.target.value))} disabled={disabled} placeholder={value.code === 'other' ? '+…' : '70012345'} aria-invalid={Boolean(error)} aria-describedby={`${id}-hint${error ? ` ${id}-error` : ''}`}/></div></div>
    {error && <span id={`${id}-error`} className="ecm-auth-field-error">{error}</span>}<small id={`${id}-hint`}>{value.code === 'other' ? 'Escribe el número completo con + y código de país.' : 'Escribe tu número sin repetir el código de país.'}{optional ? ' Puedes dejarlo vacío.' : ''}</small>
  </div>;
}
