import {useEffect,useRef} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './ResourceUx.css';
export default function GeoPlaces({places,selectedId,onSelect}){
 const container=useRef(null),map=useRef(null),group=useRef(null),select=useRef(onSelect);
 useEffect(()=>{select.current=onSelect;},[onSelect]);
 useEffect(()=>{const instance=L.map(container.current).setView([-16.5,-68.15],12);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(instance);map.current=instance;group.current=L.layerGroup().addTo(instance);return()=>{instance.remove();map.current=null;group.current=null;};},[]);
 useEffect(()=>{const layer=group.current;if(!layer)return;layer.clearLayers();const points=[];for(const p of places){if(!p.locationVerified||!Number.isFinite(p.latitude)||!Number.isFinite(p.longitude))continue;const latLng=[p.latitude,p.longitude];points.push(latLng);const label=document.createElement('span');label.textContent=p.name;L.circleMarker(latLng,{radius:p.id===selectedId?11:7,color:'#35445a',fillColor:'#df683e',fillOpacity:.85}).bindTooltip(label).on('click',()=>select.current(p.id)).addTo(layer);}if(points.length&&map.current)map.current.fitBounds(points,{padding:[30,30],maxZoom:15});},[places,selectedId]);
 return <div ref={container} className="resource-map" aria-label="Mapa geográfico de lugares verificados"/>;
}
