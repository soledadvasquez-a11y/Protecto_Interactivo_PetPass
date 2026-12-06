import db from '../db.js'
import { endpoint, UUID, fail } from '../utils/resources.js'
export const getPublicPet=endpoint((req,res)=>{
  const key=req.params.publicId
  if(!UUID.test(key))fail(404,'Perfil no disponible. Si el QR es antiguo, solicita un carnet actualizado.')
  const row=db.prepare(`SELECT p.publicId,p.name,p.photo,p.species,p.breed,p.color,p.status,u.name AS tutorName,u.phone AS tutorPhone,u.shareName,u.sharePhone FROM pets p JOIN users u ON u.id=p.ownerId WHERE p.publicId=?`).get(key.toLowerCase())
  if(!row)fail(404,'Perfil público no disponible')
  res.set('Cache-Control','no-store')
  res.json({publicId:row.publicId,name:row.name,photo:row.photo,species:row.species,breed:row.breed,color:row.color,status:row.status,tutor:{name:row.shareName===1?row.tutorName:null,phone:row.sharePhone===1&&/^\+[1-9]\d{6,14}$/.test(row.tutorPhone)?row.tutorPhone:null}})
})
