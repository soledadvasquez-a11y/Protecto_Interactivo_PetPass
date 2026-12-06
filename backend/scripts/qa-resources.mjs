import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
const base=process.env.QA_API_URL||'http://localhost:3000'
if(!['localhost','127.0.0.1'].includes(new URL(base).hostname))throw Error('Solo API local de QA')
let count=0
async function req(path,status,token,method='GET',body){
 const r=await fetch(`${base}/api${path}`,{method,headers:{...(token?{Authorization:`Bearer ${token}`} : {}),...(body!==undefined?{'Content-Type':'application/json'}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(15000)})
 const raw=await r.text();assert.equal(r.status,status,`${method} ${path}: ${raw.slice(0,200)}`);count++;console.log(`PASS ${method} ${path} ${status}`);return raw?JSON.parse(raw):null
}
const tag=randomUUID(), password='PruebaECM-2026!'
const a=await req('/auth/register',201,null,'POST',{name:'QA A',email:`a-${tag}@example.test`,phone:'+59170000001',password})
const b=await req('/auth/register',201,null,'POST',{name:'QA B',email:`b-${tag}@example.test`,phone:'+59170000002',password})
const A=a.token,B=b.token
await req('/mascotas',401)
const pet=await req('/mascotas',201,A,'POST',{name:'QA Toby',species:'Perro',ownerId:b.user.id,status:'lost',publicId:'1'})
assert.equal(pet.status,'normal');assert.notEqual(pet.publicId,'1');assert.ok(!('ownerId' in pet))
assert.equal((await req('/mascotas',200,A)).some(x=>x.id===pet.id),true)
assert.equal((await req('/mascotas',200,B)).some(x=>x.id===pet.id),false)
for(const method of ['GET','PUT','DELETE'])await req(`/mascotas/${pet.id}`,404,B,method,method==='PUT'?{name:'NO'}:undefined)
await req('/mascotas/1.5',400,A)
await req(`/mascotas/${pet.id}`,400,A,'PUT',{name:8})
await req(`/mascotas/${pet.id}`,400,A,'PUT',{photo:'https://example.test/p.jpg'})
const edit=await req(`/mascotas/${pet.id}`,200,A,'PUT',{name:'QA Editado',status:'lost',publicId:'otro',ownerId:b.user.id})
assert.equal(edit.status,'normal');assert.equal(edit.publicId,pet.publicId)
const jpeg='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABALDA4MChAODQ4SERATGCgaGBYWGDEjJR0oOjM9PDkzODdASFxOQERXRTc4UG1RV19iZ2hnPk1xeXBkeFxlZ2P/2wBDARESEhgVGC8aGi9jQjhCY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2P/wAARCAAIAAgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCzRRRXaeYf/9k='
assert.equal((await req(`/mascotas/${pet.id}`,200,A,'PUT',{photo:jpeg})).photo,jpeg)
assert.equal((await req(`/mascotas/${pet.id}`,200,A,'PUT',{name:'QA Editado'})).photo,jpeg)
assert.equal((await req(`/mascotas/${pet.id}`,200,A,'PUT',{photo:null})).photo,null)
const hpath=`/mascotas/${pet.id}/historial`, payload={type:'vaccine',title:'QA vacuna',date:'2026-12-01',nextDate:'2027-01-01'}
await req(hpath,404,B);await req(hpath,404,B,'POST',payload)
await req(hpath,400,A,'POST',{...payload,date:'2026-02-30'})
await req(hpath,400,A,'POST',{...payload,nextDate:'2025-01-01'})
const h=await req(hpath,201,A,'POST',payload)
for(const method of ['GET','PUT','DELETE'])await req(`/historial/${h.id}`,404,B,method,method==='PUT'?payload:undefined)
assert.equal((await req(hpath+'?type=vaccine',200,A)).length,1)
await req(`/historial/${h.id}`,200,A,'PUT',{title:'Editado',petId:999})
const pub=`/publico/mascotas/${pet.publicId}`
let publicPet=await req(pub,200);assert.deepEqual(publicPet.tutor,{name:null,phone:null});assert.deepEqual(Object.keys(publicPet).sort(),['publicId','name','photo','species','breed','color','status','tutor'].sort())
await req(`/publico/mascotas/${pet.id}`,404)
await req('/auth/me',200,A,'PUT',{shareName:true,sharePhone:true})
publicPet=await req(pub,200);assert.equal(publicPet.tutor.name,'QA A');assert.equal(publicPet.tutor.phone,'+59170000001')
await req('/auth/me',200,A,'PUT',{sharePhone:false,shareName:false});assert.deepEqual((await req(pub,200)).tutor,{name:null,phone:null})
const alert={type:'lost',petId:pet.id,zone:'centro',description:'Alerta ficticia',contact:''}
await req('/alertas',401,null,'POST',alert);await req('/alertas',404,B,'POST',alert)
const x=await req('/alertas',201,A,'POST',alert),y=await req('/alertas',201,A,'POST',alert)
assert.equal((await req(`/mascotas/${pet.id}`,200,A)).status,'lost')
const feed=await req('/alertas',200);const publicAlert=feed.find(v=>v.id===x.id);assert.equal(publicAlert.canEdit,false);assert.equal(publicAlert.petId,null);assert.ok(!('authorId' in publicAlert))
await req('/alertas?mine=1',401);assert.ok((await req('/alertas?mine=1',200,A)).some(v=>v.id===x.id&&v.canEdit));assert.ok(!(await req('/alertas?mine=1',200,B)).some(v=>v.id===x.id))
await req(`/alertas/${x.id}`,404,B,'PUT',{status:'resolved'});await req(`/alertas/${x.id}`,404,B,'DELETE')
await req(`/alertas/${x.id}`,200,A,'PUT',{status:'resolved'});assert.equal((await req(`/mascotas/${pet.id}`,200,A)).status,'lost')
await req(`/alertas/${y.id}`,204,A,'DELETE');assert.equal((await req(`/mascotas/${pet.id}`,200,A)).status,'normal')
await req(`/alertas/${x.id}`,200,A,'PUT',{status:'active'});assert.equal((await req(`/mascotas/${pet.id}`,200,A)).status,'lost')
await req(`/alertas/${x.id}`,400,A,'PUT',{petId:null});assert.equal((await req(`/mascotas/${pet.id}`,200,A)).status,'lost')
await req(`/alertas/${x.id}`,400,A,'PUT',{type:'adoption'});await req(`/alertas/${x.id}`,200,A,'PUT',{description:'Editada'}); await req(`/historial/${h.id}`,204,A,'DELETE')
const h2=await req(hpath,201,A,'POST',payload)
await req(`/mascotas/${pet.id}`,204,A,'DELETE');await req(pub,404);await req(`/historial/${h2.id}`,404,A)
assert.equal((await req(`/alertas/${x.id}`,200,A)).petId,null)
await req(`/alertas/${x.id}`,204,A,'DELETE');await req('/lugares',200)
console.log(`QA recursos: ${count} respuestas HTTP y aserciones verificadas. Usuarios QA ficticios quedan en la BD de prueba.`)
