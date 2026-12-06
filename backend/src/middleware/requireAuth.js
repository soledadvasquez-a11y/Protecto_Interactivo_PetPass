
import db from '../db.js'
import { hashToken } from '../utils/session.js'

export function requireAuth(req, res, next) {

  // Obtener el token de la cabecera Authorization.
  const match = /^Bearer ([a-f0-9]{64})$/i.exec(
    req.get('Authorization') || ''
  )

  if (!match) {
    return res.status(401).json({
      error: 'Inicia sesión para continuar'
    })
  }

  const tokenHash = hashToken(match[1])

  // Buscar un usuario con una sesión válida.
  const user = db.prepare(`
    SELECT u.*
    FROM users u
    JOIN sessions s
      ON s.userId = u.id
    WHERE s.tokenHash = ?
      AND s.expiresAt > ?
  `).get(
    tokenHash,
    new Date().toISOString()
  )

  if (!user) {
    return res.status(401).json({
      error: 'Sesión inválida o vencida'
    })
  }

  // Incorporar el usuario autenticado a la solicitud.
  req.user = user
  req.tokenHash = tokenHash

  // Continuar hacia el controlador.
  next()
}
