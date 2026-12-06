import db from '../db.js'
import { Buffer } from 'node:buffer'

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
export function fail(status, message) { throw Object.assign(new Error(message), { resourceStatus: status }) }
export function endpoint(fn) {
  return (req, res, next) => {
    try { return fn(req, res) }
    catch (err) { if (err.resourceStatus) return res.status(err.resourceStatus).json({ error: err.message }); return next(err) }
  }
}
export function body(req) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) fail(400, 'Envía un objeto JSON válido')
  return req.body
}
export function id(value) {
  const n = typeof value === 'number' ? value : typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : NaN
  if (!Number.isSafeInteger(n) || n <= 0) fail(400, 'Identificador inválido')
  return n
}
export function text(value, label, max, required = false) {
  if (value == null && !required) return ''
  if (typeof value !== 'string' || value.trim().length > max || (required && !value.trim())) fail(400, `${label}: valor inválido (máximo ${max} caracteres)`)
  return value.trim()
}
export function option(value, values, label) { if (!values.includes(value)) fail(400, `${label} no válido`); return value }
export function date(value, label, required = false) {
  if ((value === '' || value == null) && !required) return ''
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) fail(400, `${label}: usa AAAA-MM-DD`)
  const parsed = new Date(`${value}T00:00:00.000Z`)
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) fail(400, `${label} inválida`)
  return value
}
export function photo(value) {
  if (value == null || value === '') return null
  if (typeof value !== 'string' || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value)) fail(400, 'Selecciona una foto JPEG comprimida')
  const raw = value.slice('data:image/jpeg;base64,'.length)
  if (raw.length > 70000 || raw.length % 4 !== 0) fail(400, 'La foto supera el tamaño permitido o no es válida')
  const bytes = Buffer.from(raw, 'base64')
  if (bytes.length < 4 || bytes[0] !== 255 || bytes[1] !== 216 || bytes.at(-2) !== 255 || bytes.at(-1) !== 217) fail(400, 'Imagen JPEG inválida')
  return value
}
export function ownPet(petId, userId) {
  const row = db.prepare('SELECT * FROM pets WHERE id=? AND ownerId=?').get(petId, userId)
  if (!row) fail(404, 'Mascota no encontrada')
  return row
}
export function transaction(fn) {
  db.exec('BEGIN IMMEDIATE')
  try { const result = fn(); db.exec('COMMIT'); return result }
  catch (err) { db.exec('ROLLBACK'); throw err }
}
export function syncLost(petId) {
  if (petId == null) return
  db.prepare(`UPDATE pets SET status=CASE WHEN EXISTS (
    SELECT 1 FROM alerts a WHERE a.petId=pets.id AND a.authorId=pets.ownerId AND a.type='lost' AND a.status='active'
  ) THEN 'lost' ELSE 'normal' END WHERE id=?`).run(petId)
}
export function privatePet(row) { const result={...row}; delete result.ownerId; return result }
