
import { Buffer } from 'node:buffer'
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

export function validPassword(value) {
  return (
    typeof value === 'string' &&
    value.length >= 8 &&
    value.length <= 128
  )
}

export function hashPassword(password) {
  if (!validPassword(password)) {
    throw new Error('Contraseña inválida')
  }

  const salt = randomBytes(16).toString('hex')

  return `scrypt1:${salt}:${scryptSync(
    password,
    salt,
    64
  ).toString('hex')}`
}

export function verifyPassword(password, stored) {
  if (
    !validPassword(password) ||
    typeof stored !== 'string'
  ) {
    return false
  }

  const [version, salt, hash] = stored.split(':')

  if (
    version !== 'scrypt1' ||
    !/^[a-f0-9]{32}$/.test(salt || '') ||
    !/^[a-f0-9]{128}$/.test(hash || '')
  ) {
    return false
  }

  return timingSafeEqual(
    scryptSync(password, salt, 64),
    Buffer.from(hash, 'hex')
  )
}
