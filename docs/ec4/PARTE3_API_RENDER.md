# PetPass La Paz · EC4 · Parte 3
## API Express publicada en Render

- Responsable: **Daniel**
- Fecha real: **2026-11-30**
- Repositorio: `soledadvasquez-a11y/Protecto_Interactivo_PetPass`
- Rama desplegada: `main`
- Commit desplegado: `f3324d9` (`f3324d9e5c8dcefe0ba3070369dd05b25ce35732`)
- Rama de documentación: `chore/ec4-parte3-api-render-publicada`
- URL base HTTPS: `https://petpass-la-paz-api.onrender.com`
- Estado: **CERRADO**

## Objetivo
Publicar PetPass API en Render y validar que funcione por HTTPS fuera de la red local del equipo.

## Configuración observada en Render
| Campo | Valor real |
|---|---|
| Servicio | `petpass-la-paz-api` |
| Runtime | Node |
| Repo | `soledadvasquez-a11y/Protecto_Interactivo_PetPass` |
| Branch | `main` |
| Root Directory | `backend` |
| Build | `npm ci` |
| Start | `npm start` |
| Versión Node de los Logs | `24.23.0` |
| Región | `Oregon (US West)` |
| Plan | `Free` ($0 / month) |
| URL base | `https://petpass-la-paz-api.onrender.com` |

## Logs y despliegue
- Resultado del build: `Build successful` (67 paquetes instalados con `npm ci` en 666ms, 0 vulnerabilidades).
- Resultado del start: `node src/server.js` ejecutado; carga inicial de SQLite (`6 mascotas`, `13 registros`, `13 lugares`, `6 alertas`).
- Estado del servicio: `Deploy succeeded | Live`.
- Observaciones: Puerto dinámico gestionado por Render mediante `process.env.PORT`.

## Matriz de pruebas
| ID | Caso | Obtenido | Estado |
|---|---|---|---|
| P3-01 | GET /api/health | HTTP 200 OK · `{"status":"ok"}` | PASA |
| P3-02 | GET /api/mascotas | HTTP 200 OK · JSON con 6 mascotas | PASA |
| P3-03 | GET /api/mascotas/1 | HTTP 200 OK · JSON detalle mascota 1 | PASA |
| P3-04 | GET historial | HTTP 200 OK · JSON historial mascota 1 | PASA |
| P3-05 | GET lugares/GPS | HTTP 200 OK · 13 lugares (6 con GPS verificado) | PASA |
| P3-06 | GET alertas | HTTP 200 OK · JSON con 6 alertas iniciales | PASA |
| P3-07 | Error 400 | HTTP 400 Bad Request · `{"error":"Especie no válida"}` | PASA |
| P3-08 | Error 404 mascota | HTTP 404 Not Found · `{"error":"Mascota no encontrada"}` | PASA |
| P3-09 | Error 404 ruta | HTTP 404 Not Found · `{"error":"Ruta no encontrada"}` | PASA |
| P3-10 | CORS preflight | `Access-Control-Allow-Origin: *` en OPTIONS | PASA |
| P3-11 | Escritura ficticia (si autorizada) | No ejecutada — riesgo de exposición pública sin auth | NO EJECUTADA |
| P3-12 | Celular con datos móviles | HTTP 200 OK · `{"status":"ok"}` fuera de Wi-Fi local | PASA |

## Verificación fuera de la red local
- Dispositivo: Smartphone físico
- Conexión: Datos móviles con Wi-Fi apagado
- URL consultada: `https://petpass-la-paz-api.onrender.com/api/health`
- Resultado: `{"status":"ok"}` (2026-11-30)

## Limitaciones
- SQLite en el plan Free es efímera; no garantiza persistencia tras reinicios o nuevos despliegues.
- API académica sin autenticación real: usar exclusivamente con datos ficticios de demostración.
- Puede haber arranque en frío (50 segundos o más) de Render Free después de inactividad (considerar timeout de 5s en cliente móvil EC3).
- Publicación web, adaptación móvil y APK quedan para Partes 4–6.

## Entrega al equipo
- URL base de API: `https://petpass-la-paz-api.onrender.com`
- URL health: `https://petpass-la-paz-api.onrender.com/api/health`
- Commit desplegado: `f3324d9`
- Pruebas exitosas: 11 PASA / 1 NO EJECUTADA / 0 FALLA
- Pendientes/fallas: Ninguna en alcance de Parte 3
- Estado general: **CERRADO**
