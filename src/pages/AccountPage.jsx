import { useCallback, useEffect, useRef, useState } from 'react';
import { AuthField, AuthNotice, AuthSelect, PhoneField } from '../components/AuthFields.jsx';
import Button from '../components/Button/Button.jsx';
import { useAuth } from '../auth/AuthContext.js';
import { OTHER_ZONE, ZONE_OPTIONS, profileForm, profileErrors, profileBody, passwordErrors, hasErrors, errorMessage } from '../utils/authForms.js';
import './AccountPage.css';
import './AccountAuthUx.css';

function AccountPage() {
  const { user, refreshProfile, saveProfile, changePassword, logout } = useAuth()
  const [form, setForm] = useState(() => profileForm(user))
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirm: '' })
  const [loading, setLoading] = useState(true)
  const [refreshError, setRefreshError] = useState('')
  const [busy, setBusy] = useState('')
  const [dirty, setDirty] = useState(false)
  const [profileFields, setProfileFields] = useState({})
  const [passFields, setPassFields] = useState({})
  const [profileError, setProfileError] = useState('')
  const [passError, setPassError] = useState('')
  const [logoutError, setLogoutError] = useState('')
  const [message, setMessage] = useState('')
  const dirtyRef = useRef(false)
  const operation = useRef('')

  // Cargar al entrar; conservar un borrador si el usuario vuelve a esta pantalla.
  const load = useCallback(async (discard = false) => {
    if (operation.current || (dirtyRef.current && !discard)) return
    operation.current = 'refresh'
    setLoading(true); setRefreshError(''); setMessage('')
    try {
      const fresh = await refreshProfile()
      setForm(profileForm(fresh))
      dirtyRef.current = false; setDirty(false)
      setProfileFields({}); setProfileError('')
    } catch (e) {
      setRefreshError(errorMessage(e, 'No se pudo actualizar el perfil.'))
    } finally {
      operation.current = ''; setLoading(false)
    }
  }, [refreshProfile])

  useEffect(() => {
    // La ruta se desmonta al salir de Mi Cuenta. Diferir evita setState síncrono en el efecto.
    let active = true
    Promise.resolve().then(() => { if (active) void load() })
    return () => { active = false }
  }, [load])

  function change(field, value) {
    if (operation.current) return
    dirtyRef.current = true; setDirty(true)
    setForm(old => ({ ...old, [field]: value }))
    setProfileFields(old => ({ ...old, [field === 'otherZone' ? 'zone' : field]: '' }))
    setProfileError(''); setMessage('')
  }
  function changePass(field, value) {
    if (operation.current) return
    setPasswords(old => ({ ...old, [field]: value }))
    setPassFields(old => ({ ...old, [field]: '', ...(field === 'newPassword' ? { confirm: '' } : {}) }))
    setPassError('')
  }
  async function run(kind, action, onError) {
    if (operation.current) return
    operation.current = kind; setBusy(kind); onError('')
    try { await action() } catch (e) { onError(errorMessage(e)) }
    finally { operation.current = ''; setBusy('') }
  }
  function save() {
    if (operation.current || refreshError) return
    const errors = profileErrors(form)
    setProfileFields(errors); setMessage(''); setProfileError('')
    if (hasErrors(errors)) return
    run('profile', async () => {
      const updated = await saveProfile(profileBody(form))
      setForm(profileForm(updated)); dirtyRef.current = false; setDirty(false)
      setMessage('Cambios guardados correctamente.')
    }, setProfileError)
  }
  function updatePassword() {
    if (operation.current) return
    const errors = passwordErrors(passwords)
    setPassFields(errors); setPassError('')
    if (hasErrors(errors)) return
    run('password', () => changePassword({ currentPassword: passwords.currentPassword, newPassword: passwords.newPassword }), setPassError)
  }
  const locked = loading || Boolean(busy)
  const profileLocked = locked || Boolean(refreshError)
  return <main className="ecm-account">
    <h1>Mi Cuenta</h1>
    <header className="ecm-account__hero"><div className="ecm-account__avatar" aria-hidden="true">{user.name.trim().slice(0, 1).toUpperCase()}</div><h2>{user.name}</h2><p>Tutor de PetPass</p></header>
    <form className="ecm-account__form" onSubmit={event => { event.preventDefault(); save() }} noValidate>
      <section className="ecm-account__card" aria-labelledby="ecm-personal">
        <h2 id="ecm-personal">Datos personales</h2>
        {loading && <AuthNotice type="info">Actualizando tus datos…</AuthNotice>}
        <AuthNotice>{refreshError}</AuthNotice>
        {dirty && <p className="ecm-account__hint">Tienes cambios sin guardar. Puedes guardarlos o descartarlos al actualizar.</p>}
        <Button variant="secondary" disabled={locked} onClick={() => load(true)}>{dirty ? 'Descartar y actualizar' : 'Actualizar datos'}</Button>
        <AuthField label="Nombre completo *" value={form.name} onChange={v => change('name', v)} error={profileFields.name} disabled={profileLocked} maxLength={100}/>
        <AuthField label="Correo electrónico" value={user.email} readOnly hint="Vinculado a tu cuenta. No se puede modificar."/>
        <PhoneField label="Teléfono / WhatsApp *" value={form.phone} onChange={v => change('phone', v)} error={profileFields.phone} disabled={profileLocked}/>
        <AuthSelect label="Zona de residencia" value={form.zone} options={ZONE_OPTIONS} onChange={v => change('zone', v)} disabled={profileLocked}/>
        {form.zone === OTHER_ZONE && <AuthField label="Especifica tu zona" value={form.otherZone} onChange={v => change('otherZone', v)} error={profileFields.zone} disabled={profileLocked} maxLength={100} placeholder="Ej. Villa Fátima"/>}
        <PhoneField label="Contacto de emergencia (opcional)" value={form.emergencyContact} onChange={v => change('emergencyContact', v)} error={profileFields.emergencyContact} disabled={profileLocked} optional/>
      </section>
      <section className="ecm-account__card" aria-labelledby="ecm-privacy">
        <h2 id="ecm-privacy">Privacidad</h2>
        <p className="ecm-account__hint">Elige qué información se podrá mostrar en el perfil público de tu mascota cuando esté habilitado.</p>
        <label className="ecm-account__consent"><input type="checkbox" checked={form.shareName} onChange={e => change('shareName', e.target.checked)} disabled={profileLocked}/>Compartir mi nombre</label>
        <label className="ecm-account__consent"><input type="checkbox" checked={form.sharePhone} onChange={e => change('sharePhone', e.target.checked)} disabled={profileLocked}/>Compartir mi teléfono</label>
      </section>
              <AuthNotice>{profileError}</AuthNotice>
        <Button type="submit" disabled={profileLocked}>{busy === 'profile' ? 'Guardando…' : 'Guardar cambios'}</Button>
        <AuthNotice type="success">{message}</AuthNotice>
    </form>
    <form className="ecm-account__card" onSubmit={event => { event.preventDefault(); updatePassword() }} noValidate aria-labelledby="ecm-security">
      <h2 id="ecm-security">Seguridad de la cuenta</h2>
      <p className="ecm-account__hint">Al cambiar tu contraseña se cerrarán todas tus sesiones.</p>
      <AuthField label="Contraseña actual" type="password" value={passwords.currentPassword} onChange={v => changePass('currentPassword', v)} autoComplete="current-password" error={passFields.currentPassword} disabled={locked}/>
      <AuthField label="Nueva contraseña" type="password" value={passwords.newPassword} onChange={v => changePass('newPassword', v)} autoComplete="new-password" hint="Entre 8 y 128 caracteres." error={passFields.newPassword} disabled={locked}/>
      <AuthField label="Confirmar nueva contraseña" type="password" value={passwords.confirm} onChange={v => changePass('confirm', v)} autoComplete="new-password" error={passFields.confirm} disabled={locked}/>
      <AuthNotice>{passError}</AuthNotice>
      <Button type="submit" disabled={locked}>{busy === 'password' ? 'Actualizando…' : 'Cambiar contraseña'}</Button>
    </form>
    <AuthNotice>{logoutError}</AuthNotice>
    <Button variant="secondary" onClick={() => run('logout', logout, setLogoutError)} disabled={locked}>{busy === 'logout' ? 'Cerrando…' : 'Cerrar sesión'}</Button>
  </main>
}
export default AccountPage;
