
import db from '../db.js'

import {
  hashPassword,
  validPassword,
  verifyPassword
} from '../utils/password.js'

import {
  issueSession,
  publicUser
} from '../utils/session.js'

// =====================================================
// FUNCIONES AUXILIARES
// =====================================================

const byEmail = email =>
  db.prepare(`
    SELECT * FROM users WHERE email = ?
  `).get(email)

const byId = id =>
  db.prepare(`
    SELECT * FROM users WHERE id = ?
  `).get(id)

const normalizeEmail = value =>
  typeof value === 'string'
    ? value.trim().toLowerCase()
    : ''

const validEmail = email =>
  email.length <= 254 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const phone = value =>
  typeof value === 'string'
    ? value.trim().replace(/[\s()-]/g, '')
    : ''

const validPhone = value =>
  /^\+?[0-9]{7,15}$/.test(value)

const error = (res, status, message) =>
  res.status(status).json({
    error: message
  })

// =====================================================
// VALIDACIÓN DE DATOS PERSONALES
// =====================================================

function profile(body, previous = {}) {

  const take = (key, fallback = '') =>
    Object.hasOwn(body, key)
      ? body[key]
      : (previous[key] ?? fallback)

  const name = take('name')
  const rawPhone = take('phone')
  const zone = take('zone')
  const emergency = take('emergencyContact')

  const sharePhone = take('sharePhone', false)
  const shareName = take('shareName', false)

  if (
    typeof name !== 'string' ||
    !name.trim() ||
    name.trim().length > 100
  ) {
    throw new Error(
      'Nombre obligatorio (máximo 100 caracteres)'
    )
  }

  if (!validPhone(phone(rawPhone))) {
    throw new Error(
      'Teléfono obligatorio: 7 a 15 dígitos; incluye código de país para compartir'
    )
  }

  if (
    typeof zone !== 'string' ||
    zone.trim().length > 100
  ) {
    throw new Error('Zona inválida')
  }

  if (
    typeof emergency !== 'string' ||
    (
      emergency.trim() &&
      !validPhone(phone(emergency))
    )
  ) {
    throw new Error(
      'Contacto de emergencia inválido'
    )
  }

  if (
    ![true, false, 0, 1].includes(sharePhone) ||
    ![true, false, 0, 1].includes(shareName)
  ) {
    throw new Error('Consentimiento inválido')
  }

  if (
    sharePhone &&
    !/^\+[0-9]{7,15}$/.test(phone(rawPhone))
  ) {
    throw new Error(
      'Para compartir teléfono, usa formato internacional, por ejemplo +591…'
    )
  }

  return {
    name: name.trim(),
    phone: phone(rawPhone),
    zone: zone.trim(),
    emergencyContact: phone(emergency),
    sharePhone: Number(Boolean(sharePhone)),
    shareName: Number(Boolean(shareName))
  }
}

// =====================================================
// TRANSACCIONES SQLITE
// =====================================================

function transaction(work) {

  db.exec('BEGIN IMMEDIATE')

  try {
    const result = work()

    db.exec('COMMIT')

    return result

  } catch (e) {

    db.exec('ROLLBACK')

    throw e
  }
}

// =====================================================
// REGISTRAR TUTOR
// POST /api/auth/register
// =====================================================

export function register(req, res) {

  const body = req.body || {}

  const email = normalizeEmail(body.email)

  if (!validEmail(email)) {
    return error(res, 400, 'Correo inválido')
  }

  if (!validPassword(body.password)) {
    return error(
      res,
      400,
      'La contraseña debe tener entre 8 y 128 caracteres'
    )
  }

  let p

    try {
    p = profile({
        ...body,
        sharePhone: false,
        shareName: false
    })

    } catch (e) {
    return error(res, 400, e.message)
    }

  if (byEmail(email)) {
    return error(
      res,
      409,
      'El correo ya está registrado'
    )
  }

  const now = new Date().toISOString()

  const result = transaction(() => {

    const id = Number(
      db.prepare(`
        INSERT INTO users (
          name,
          email,
          passwordHash,
          phone,
          zone,
          emergencyContact,
          sharePhone,
          shareName,
          createdAt,
          updatedAt
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        p.name,
        email,
        hashPassword(body.password),
        p.phone,
        p.zone,
        p.emergencyContact,
        p.sharePhone,
        p.shareName,
        now,
        now
      ).lastInsertRowid
    )

    return issueSession(byId(id))
  })

  return res.status(201).json(result)
}

// =====================================================
// INICIAR SESIÓN
// POST /api/auth/login
// =====================================================

// Hash auxiliar para que un correo inexistente
// también realice una comprobación de contraseña.

const dummyHash = hashPassword(
  'PetPass dummy hash not an account'
)

export function login(req, res) {

  const email = normalizeEmail(req.body?.email)
  const password = req.body?.password

  if (
    !validEmail(email) ||
    !validPassword(password)
  ) {
    return error(
      res,
      401,
      'Correo o contraseña incorrectos'
    )
  }

  const user = byEmail(email)

  if (
    !verifyPassword(
      password,
      user?.passwordHash || dummyHash
    ) ||
    !user
  ) {
    return error(
      res,
      401,
      'Correo o contraseña incorrectos'
    )
  }

  return res.json(issueSession(user))
}

// =====================================================
// CONSULTAR CUENTA
// GET /api/auth/me
// =====================================================

export function me(req, res) {

  return res.json(
    publicUser(req.user)
  )
}

// =====================================================
// ACTUALIZAR CUENTA
// PUT /api/auth/me
// =====================================================

export function updateMe(req, res) {

  const body = req.body || {}

  // El correo permanece fijo durante ECM.

  if (
    Object.hasOwn(body, 'email') &&
    normalizeEmail(body.email) !== req.user.email
  ) {
    return error(
      res,
      400,
      'El correo no se puede cambiar en ECM'
    )
  }

  let p

  try {
    p = profile(body, req.user)

  } catch (e) {
    return error(res, 400, e.message)
  }

  db.prepare(`
    UPDATE users
    SET
      name = ?,
      phone = ?,
      zone = ?,
      emergencyContact = ?,
      sharePhone = ?,
      shareName = ?,
      updatedAt = ?
    WHERE id = ?
  `).run(
    p.name,
    p.phone,
    p.zone,
    p.emergencyContact,
    p.sharePhone,
    p.shareName,
    new Date().toISOString(),
    req.user.id
  )

  return res.json(
    publicUser(byId(req.user.id))
  )
}

// =====================================================
// CAMBIAR CONTRASEÑA
// PUT /api/auth/password
// =====================================================

export function changePassword(req, res) {

  const {
    currentPassword,
    newPassword
  } = req.body || {}

  if (
    !verifyPassword(
      currentPassword,
      req.user.passwordHash
    )
  ) {
    return error(
      res,
      400,
      'La contraseña actual no es correcta'
    )
  }

  if (
    !validPassword(newPassword) ||
    newPassword === currentPassword
  ) {
    return error(
      res,
      400,
      'Usa una contraseña nueva de 8 a 128 caracteres'
    )
  }

  transaction(() => {

    db.prepare(`
      UPDATE users
      SET
        passwordHash = ?,
        updatedAt = ?
      WHERE id = ?
    `).run(
      hashPassword(newPassword),
      new Date().toISOString(),
      req.user.id
    )

    // Invalidar todas las sesiones del tutor.

    db.prepare(`
      DELETE FROM sessions
      WHERE userId = ?
    `).run(req.user.id)
  })

  return res.status(204).end()
}

// =====================================================
// CERRAR SESIÓN
// POST /api/auth/logout
// =====================================================

export function logout(req, res) {

  db.prepare(`
    DELETE FROM sessions
    WHERE tokenHash = ?
  `).run(req.tokenHash)

  return res.status(204).end()
}
