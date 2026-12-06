import db from '../db.js'
import { randomUUID } from 'node:crypto'
import { endpoint, body, id, text, option, date, photo, ownPet, privatePet } from '../utils/resources.js'
const species = ['Perro', 'Gato']
function values(input, previous = {}) {
  const take = key => Object.hasOwn(input, key) ? input[key] : previous[key]
  return [text(take('name'), 'Nombre', 100, true), option(take('species'), species, 'Especie'),
    ...['breed','age','weight','sex','color'].map(key => text(take(key), key, 100)), date(take('birthDate'), 'Nacimiento'),
    Object.hasOwn(input,'photo') ? photo(input.photo) : previous.photo ?? null]
}
export const getPets = endpoint((req,res) => {
  const filter = req.query.especie
  const rows = filter ? db.prepare('SELECT * FROM pets WHERE ownerId=? AND species=? ORDER BY id').all(req.user.id, option(filter,species,'Especie')) : db.prepare('SELECT * FROM pets WHERE ownerId=? ORDER BY id').all(req.user.id)
  res.json(rows.map(privatePet))
})
export const getPetById = endpoint((req,res) => res.json(privatePet(ownPet(id(req.params.id),req.user.id))))
export const createPet = endpoint((req,res) => {
  const result = db.prepare(`INSERT INTO pets(name,species,breed,age,weight,sex,color,birthDate,photo,status,ownerId,publicId) VALUES(?,?,?,?,?,?,?,?,?,'normal',?,?)`).run(...values(body(req)),req.user.id,randomUUID())
  res.status(201).json(privatePet(ownPet(Number(result.lastInsertRowid),req.user.id)))
})
export const updatePet = endpoint((req,res) => {
  const key=id(req.params.id), current=ownPet(key,req.user.id)
  db.prepare('UPDATE pets SET name=?,species=?,breed=?,age=?,weight=?,sex=?,color=?,birthDate=?,photo=? WHERE id=? AND ownerId=?').run(...values(body(req),current),key,req.user.id)
  res.json(privatePet(ownPet(key,req.user.id)))
})
export const deletePet = endpoint((req,res) => {
  const key=id(req.params.id); ownPet(key,req.user.id)
  db.prepare('DELETE FROM pets WHERE id=? AND ownerId=?').run(key,req.user.id)
  res.status(204).send()
})
