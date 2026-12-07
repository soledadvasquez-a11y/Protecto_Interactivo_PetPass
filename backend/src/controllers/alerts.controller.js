import db from '../db.js'
import { endpoint, body, id, text, option, date, photo, ownPet, fail, transaction, syncLost } from '../utils/resources.js'
const types=['lost','adoption','emergency'], zones=['sopocachi','miraflores','zona-sur','el-alto','centro'], statuses=['active','resolved']
const labels={sopocachi:'Sopocachi, La Paz',miraflores:'Miraflores, La Paz','zona-sur':'Zona Sur, La Paz','el-alto':'El Alto',centro:'Centro, La Paz'}
function find(key) { return db.prepare('SELECT * FROM alerts WHERE id=? AND authorId IS NOT NULL').get(key) }
function own(key,userId) {const row=find(key);if(!row||row.authorId!==userId)fail(404,'Alerta no encontrada');return row}
function output(row,userId) {
  // El contacto de una alerta es información escrita expresamente para publicar; jamás copiar el teléfono de cuenta.
  const canEdit=row.authorId===userId
  const result={...row,petId:canEdit?row.petId:null,canEdit};delete result.authorId
  return result
}
function values(input, userId, previous={}) {
  const take=key=>Object.hasOwn(input,key)?input[key]:previous[key]
  const type=option(take('type'),types,'Tipo'),zone=option(take('zone'),zones,'Zona')
  const raw=take('petId');const chosen=raw==null||raw===''?null:ownPet(id(raw),userId)
  const pet=type==='lost'?chosen:null
  const petName=type==='emergency'?'Emergencia':pet?.name||text(take('petName'),'Nombre',100)|| (type==='lost'?'Mascota perdida':'En adopción')
  const image=pet ? (pet.photo ?? null) : (Object.hasOwn(input,'photo')?photo(input.photo):previous.petId ? null : previous.photo??null)
  const location=text(Object.hasOwn(input,'location')?input.location:previous.zone===zone?previous.location:'','Ubicación',200)||labels[zone]
  const day=date(take('date')||new Date().toISOString().slice(0,10),'Fecha',true)
  return [type,pet?.id??null,petName,image,zone,location,day,text(take('description'),'Descripción',2000,true),text(take('contact'),'Contacto público',150)]
}
export const getAlerts=endpoint((req,res)=>{
  const userId=req.user?.id, {type,zone,mine}=req.query
  if(mine!==undefined&&mine!=='1')fail(400,'Filtro mine inválido')
  if(mine==='1'&&!userId)fail(401,'Inicia sesión para continuar')
  const conditions=['authorId IS NOT NULL'],args=[]
  if(type){conditions.push('type=?');args.push(option(type,types,'Tipo'))}
  if(zone){conditions.push('zone=?');args.push(option(zone,zones,'Zona'))}
  if(mine==='1'){conditions.push('authorId=?');args.push(userId)}
  res.json(db.prepare(`SELECT * FROM alerts WHERE ${conditions.join(' AND ')} ORDER BY id DESC`).all(...args).map(row=>output(row,userId)))
})
export const getAlertById=endpoint((req,res)=>{const row=find(id(req.params.id));if(!row)fail(404,'Alerta no encontrada');res.json(output(row,req.user?.id))})
export const createAlert=endpoint((req,res)=>{
  const data=values(body(req),req.user.id)
  const row=transaction(()=>{
    const result=db.prepare(`INSERT INTO alerts(type,petId,petName,photo,zone,location,date,description,contact,status,authorId) VALUES(?,?,?,?,?,?,?,?,?,'active',?)`).run(...data,req.user.id)
    syncLost(data[1]);return find(Number(result.lastInsertRowid))
  });res.status(201).json(output(row,req.user.id))
})
export const updateAlert=endpoint((req,res)=>{
  const key=id(req.params.id),old=own(key,req.user.id),input=body(req)
  const status=option(Object.hasOwn(input,'status')?input.status:old.status,statuses,'Estado')
  if(Object.hasOwn(input,'petId')){const requested=input.petId==null||input.petId===''?null:id(input.petId);if(requested!==old.petId)fail(400,'No se puede cambiar la mascota asociada a una alerta')}
  if(Object.hasOwn(input,'type')&&input.type!==old.type)fail(400,'No se puede cambiar el tipo de una alerta existente')
  const data=values(input,req.user.id,old)
  const row=transaction(()=>{
    db.prepare('UPDATE alerts SET type=?,petId=?,petName=?,photo=?,zone=?,location=?,date=?,description=?,contact=?,status=? WHERE id=? AND authorId=?').run(...data,status,key,req.user.id)
    syncLost(old.petId);syncLost(data[1]);return find(key)
  });res.json(output(row,req.user.id))
})
export const deleteAlert=endpoint((req,res)=>{
  const key=id(req.params.id),old=own(key,req.user.id)
  transaction(()=>{db.prepare('DELETE FROM alerts WHERE id=? AND authorId=?').run(key,req.user.id);syncLost(old.petId)})
  res.status(204).send()
})
