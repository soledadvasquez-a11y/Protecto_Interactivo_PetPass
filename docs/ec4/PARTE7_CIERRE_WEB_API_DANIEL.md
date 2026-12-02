# PetPass La Paz — EC4 Parte 7: Cierre público Web/API y Pruebas

- Responsable: Daniel Gutiérrez
- Fecha de inicio: 2026-12-01
- Fecha de cierre: 2026-12-02
- Repositorio: `soledadvasquez-a11y/Protecto_Interactivo_PetPass`
- Rama de cierre: `docs/ec4-p7-public-qa-final`
- Commit base: `1bc0a69`
- Estado: **CERRADO**

## 1. Servicios y artefactos públicos
- API Render: `https://petpass-la-paz-api.onrender.com` (`Live`)
- Web Render: `https://petpass-la-paz-web.onrender.com` (`Live`)
- APK Android EAS: `https://expo.dev/artifacts/eas/exCJhlNOwudPjc9e40rz6LlNq1Poe0eixtc2B3PMW-M.apk`

## 2. Verificación API pública (HTTP 200 / 400 / 404)
| ID | Método/URL | Esperado | Obtenido REAL | HTTP real | Estado |
|---|---|---|---|---|---|
| D7-01 | `GET /api/health` | `200` `{"status":"ok"}` | `{"status":"ok"}` | `200 OK` | PASA |
| D7-02 | `GET /api/mascotas` | `200` listado JSON | 6 mascotas semilla + mascota demo `id=7` (`Jaimd`) | `200 OK` | PASA |
| D7-03 | `GET /api/mascotas/1` y `/historial` | `200` detalle e historial | JSON mascota `id=1` y 3 registros asociados | `200 OK` | PASA |
| D7-04 | `GET /api/lugares` y `/api/alertas` | `200` listados JSON | 13 lugares con GPS y 6 alertas iniciales | `200 OK` | PASA |
| D7-05 | `GET /api/mascotas?especie=Hamster` | `400` especie inválida | `{"error":"Especie no válida"}` | `400 Bad Request` | PASA |
| D7-06 | `GET /api/mascotas/99999999` | `404` mascota inexistente | `{"error":"Mascota no encontrada"}` | `404 Not Found` | PASA |
| D7-07 | `GET /api/ruta-inexistente-ec4` | `404` ruta inexistente | `{"error":"Ruta no encontrada"}` | `404 Not Found` | PASA |

## 3. Verificación Web pública, APK e integración `APK -> API -> Web`
| ID | Ruta/acción | Esperado | Obtenido REAL | Estado |
|---|---|---|---|---|
| D7-08 | Web `/` y `/mascotas` | Carga datos desde API pública | Mascotas cargadas desde `petpass-la-paz-api.onrender.com` | PASA |
| D7-09 | Web carnet/historial/alertas/mapa | Navegación y GET correctos | Vistas operativas conectadas a Render | PASA |
| D7-10 | `F5` en ruta interna (`/mascotas`) | Permanece la pantalla sin 404 | Rewrite `/* -> /index.html` funcional | PASA |
| D7-11 | Prueba externa con datos móviles | Funciona fuera de red local | Tablet Android vía hotspot móvil iPhone (sin Wi-Fi local) | PASA |
| D7-12 | `npm run lint` y `npm run build` | Sin errores de lint ni compilación | ESLint limpio y build Vite exitoso | PASA |
| D7-13 | Integración `APK -> API -> Web` | Mascota creada en APK visible en Web | Mascota ficticia `id=7` (`Jaimd`, Perro) creada en APK y visible en Web | PASA |
| D7-14 | Funciones especiales APK | QR, GPS en alerta y mapa operativos | QR del carnet, GPS en alerta y mapa verificados en dispositivo | PASA |

## 4. Riesgos y limitaciones documentadas
- Arranque en frío de Render Free (~50s tras inactividad).
- SQLite en almacenamiento efímero en Render Free (sin persistencia tras reinicios/redeploys).
- API académica sin autenticación real (usar únicamente datos ficticios).
- Llamada de emergencia en perfil público web es interfaz visual simulada.

## 5. Cierre Git y versionado
- Documentación consolidada en `PRUEBAS.md` (Sección 10), `README.md` y este informe.
- Tag histórico conservado: `v1.0`.
- Tag de cierre web/API: `v1.0.1` sobre `main`.
