import { useState } from 'react';
import { compressPhoto } from '../utils/resourceUi.js';
import './ResourceUx.css';
export default function ResourcePhoto({value,onChange,disabled,onBusy=()=>{}}){
  const [busy,setBusy]=useState(false),[error,setError]=useState('');
  async function choose(event){const file=event.target.files?.[0];event.target.value='';if(!file)return;setBusy(true);onBusy(true);setError('');try{onChange(await compressPhoto(file));}catch(err){setError(err.message);}finally{setBusy(false);onBusy(false);}}
  return <div className="resource-photo">{value&&<img src={value} alt="Fotografía de mascota"/>}<label>Fotografía (opcional)<input type="file" accept="image/*" disabled={disabled||busy} onChange={choose}/></label><button type="button" disabled={disabled||busy||!value} onClick={()=>onChange(null)}>Quitar foto</button>{busy&&<p role="status">Comprimiendo…</p>}{error&&<p role="alert">{error}</p>}</div>;
}
