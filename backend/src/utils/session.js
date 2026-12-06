
import { randomBytes, createHash } from 'node:crypto'
import db from '../db.js'

// Generar el hash del token de sesión.
export const hashToken = token =>
  createHash('sha256')
    .update(token)
    .digest('hex')

// Devolver únicamente los datos permitidos del usuario.
export function publicUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    zone: row.zone ?? '',
    emergencyContact: row.emergencyContact ?? '',
    sharePhone: Boolean(row.sharePhone),
    shareName: Boolean(row.shareName)
  }
}

// Crear una nueva sesión para un usuario.
export function issueSession(user) {
  const token = randomBytes(32).toString('hex')

  const now = new Date().toISOString()

  const expiresAt = new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
  ).toISOString()

  // Limpiar sesiones expiradas.
  db.prepare(`
    DELETE FROM sessions
    WHERE expiresAt <= ?
  `).run(now)

  // Guardar el hash, nunca el token original.
  db.prepare(`
    INSERT INTO sessions (
      tokenHash,
      userId,
      expiresAt,
      createdAt
    )
    VALUES (?, ?, ?, ?)
  `).run(
    hashToken(token),
    user.id,
    expiresAt,
    now
  )

  // Respuesta compartida por web y móvil.
  return {
    user: publicUser(user),
    token,
    expiresAt
  }
}
