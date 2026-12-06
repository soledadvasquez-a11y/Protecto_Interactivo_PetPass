
// Límite básico de solicitudes de autenticación.
// Los contadores se mantienen en memoria.

const windows = new Map()

const interval = 15 * 60 * 1000

export function authRateLimit(req, res, next) {

  const now = Date.now()

  // Eliminar contadores vencidos.
  for (const [key, value] of windows) {
    if (value.until <= now) {
      windows.delete(key)
    }
  }

  const email =
    typeof req.body?.email === 'string'
      ? req.body.email
          .trim()
          .toLowerCase()
          .slice(0, 254)
      : ''

  // Límites por IP y correo.
  const keys = [
    [`ip:${req.ip}`, 60],
    ...(email ? [[`email:${email}`, 12]] : [])
  ]

  const exceeded = keys.some(
    ([key, limit]) =>
      (windows.get(key)?.count || 0) >= limit
  )

  if (windows.size >= 10000 || exceeded) {
    return res.status(429).json({
      error: 'Demasiados intentos. Vuelve a intentar más tarde'
    })
  }

  // Registrar la solicitud actual.
  for (const [key] of keys) {

    const value = windows.get(key) || {
      count: 0,
      until: now + interval
    }

    value.count++

    windows.set(key, value)
  }

  next()
}
