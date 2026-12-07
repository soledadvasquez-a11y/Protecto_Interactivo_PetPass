import { apiFetch } from './apiFetch.js';
export const PUBLIC_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const speciesOptions = ['Perro','Gato'].map(value=>({value,label:value}));
export function profileUrl(publicId) {
  if (!PUBLIC_ID.test(publicId || '')) return '';
  try {
    const base=new URL(import.meta.env.VITE_WEB_URL || window.location.origin);
    if (!['http:','https:'].includes(base.protocol) || base.username || base.password) return '';
    return `${base.origin}/mascotas/${publicId}/perfil-publico`;
  } catch { return ''; }
}
export async function resourceRequest(path,method='GET',body) {
  const response=await apiFetch(path,{method,...(body===undefined?{}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})});
  if(response.status===204)return null;
  const result=await response.json().catch(()=>null);
  if(!response.ok||result===null)throw new Error(result?.error||'No se pudo completar la solicitud.');
  return result;
}
export async function compressPhoto(file) {
  if(!file || !file.type.startsWith('image/') || file.size>20*1024*1024)throw new Error('Selecciona una imagen de hasta 20 MB.');
  const url=URL.createObjectURL(file);
  try {
    const image=new Image();image.src=url;await image.decode();
    const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');
    for(const [size,quality] of [[480,.45],[360,.32],[280,.24],[180,.2]]){
      const scale=Math.min(1,size/Math.max(image.width,image.height));canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
      ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
      const value=canvas.toDataURL('image/jpeg',quality);if(value.startsWith('data:image/jpeg;base64,')&&value.split(',')[1].length<=70000)return value;
    }
    throw new Error('La imagen sigue siendo demasiado grande.');
  } finally { URL.revokeObjectURL(url); }
}
export function contactPhone(value){const phone=String(value||'').trim().replace(/[\s()-]/g,'');return /^\+[1-9]\d{6,14}$/.test(phone)?phone:'';}
export function whatsappUrl(phone,message){const number=contactPhone(phone);return number?`https://wa.me/${number.slice(1)}?text=${encodeURIComponent(message)}`:'';}
export function gpsLink(){return new Promise((resolve,reject)=>{if(!navigator.geolocation)return reject(new Error('Ubicación no disponible en este navegador.'));navigator.geolocation.getCurrentPosition(({coords})=>resolve(`https://www.google.com/maps/search/?api=1&query=${coords.latitude},${coords.longitude}`),()=>reject(new Error('No se pudo obtener ubicación. Revisa permisos y conexión segura.')),{timeout:15000,maximumAge:0});});}
export function placeMapsUrl(place){const verified=place.locationVerified&&Number.isFinite(place.latitude)&&Number.isFinite(place.longitude);const query=verified?`${place.latitude},${place.longitude}`:`${place.name}, ${place.address}, La Paz, Bolivia`;return verified?`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;}
