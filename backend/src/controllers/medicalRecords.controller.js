import db from '../db.js'
import { endpoint, body, id, text, option, date, ownPet, fail } from '../utils/resources.js'
const types=['vaccine','deworming','consultation']
function ownRecord(key, userId) {
  const row=db.prepare('SELECT m.* FROM medical_records m JOIN pets p ON p.id=m.petId WHERE m.id=? AND p.ownerId=?').get(key,userId)
  if (!row) fail(404,'Registro médico no encontrado')
  return row
}
function values(input,previous={}) {
  const take=key=>Object.hasOwn(input,key)?input[key]:previous[key]
  const day=date(take('date'),'Fecha',true), next=date(take('nextDate'),'Próxima fecha')
  if(next && next<day) fail(400,'La próxima fecha no puede ser anterior al registro')
  return [option(take('type'),types,'Tipo'),text(take('title'),'Título',150,true),day,next,text(take('place'),'Lugar',200),text(take('description'),'Descripción',2000)]
}
export const getMedicalRecordsByPet=endpoint((req,res)=>{
  const key=id(req.params.petId);ownPet(key,req.user.id)
  const type=req.query.type
  res.json(type?db.prepare('SELECT * FROM medical_records WHERE petId=? AND type=? ORDER BY id').all(key,option(type,types,'Tipo')):db.prepare('SELECT * FROM medical_records WHERE petId=? ORDER BY id').all(key))
})
export const getMedicalRecordById=endpoint((req,res)=>res.json(ownRecord(id(req.params.id),req.user.id)))
export const createMedicalRecord=endpoint((req,res)=>{
  const key=id(req.params.petId);ownPet(key,req.user.id)
  const result=db.prepare('INSERT INTO medical_records(petId,type,title,date,nextDate,place,description) VALUES(?,?,?,?,?,?,?)').run(key,...values(body(req)))
  res.status(201).json(ownRecord(Number(result.lastInsertRowid),req.user.id))
})
export const updateMedicalRecord=endpoint((req,res)=>{
  const key=id(req.params.id), previous=ownRecord(key,req.user.id)
  db.prepare('UPDATE medical_records SET type=?,title=?,date=?,nextDate=?,place=?,description=? WHERE id=?').run(...values(body(req),previous),key)
  res.json(ownRecord(key,req.user.id))
})
export const deleteMedicalRecord=endpoint((req,res)=>{
  const key=id(req.params.id);ownRecord(key,req.user.id)
  db.prepare('DELETE FROM medical_records WHERE id=?').run(key)
  res.status(204).send()
})
