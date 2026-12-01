# PetPass La Paz — EC4 Parte 7: Verificaciones públicas Web/API

- Responsable: Daniel Gutiérrez
- Fecha de inicio: 2026-12-01
- Repositorio: `soledadvasquez-a11y/Protecto_Interactivo_PetPass`
- Rama inicial: `docs/ec4-p7-public-qa`
- Commit base: `5e7e35b`

## 1. Servicios públicos
- API: `https://petpass-la-paz-api.onrender.com`
- Web: `https://petpass-la-paz-web.onrender.com`
- Render: Servicios activos (`Live`) verificados el 2026-12-01

## 2. Matriz preliminar API
| ID | Método/URL | Esperado | Obtenido REAL | HTTP real | Estado |
|---|---|---|---|---|---|
| D7-01 | `GET /api/health` | `200` `{"status":"ok"}` | `{"status":"ok"}` | `200 OK` | PASA |
| D7-02 | `GET /api/mascotas` | `200` listado JSON | 6 mascotas (`Toby`, `Mila`, `Luna`, `Simba`, `Nala`, etc.) | `200 OK` | PASA |
| D7-03 | `GET /api/mascotas/1` y `/historial` | `200` detalle e historial | JSON mascota `id=1` y registros asociados | `200 OK` | PASA |
| D7-04 | `GET /api/lugares` y `/api/alertas` | `200` listados JSON | Listados JSON sin errores de servidor | `200 OK` | PASA |
| D7-05 | `GET /api/mascotas?especie=Hamster` | `400` especie inválida | `{"error":"Especie no válida"}` | `400 Bad Request` | PASA |
| D7-06 | `GET /api/mascotas/99999999` | `404` mascota inexistente | `{"error":"Mascota no encontrada"}` | `404 Not Found` | PASA |
| D7-07 | `GET /api/ruta-inexistente-ec4` | `404` ruta inexistente | `{"error":"Ruta no encontrada"}` | `404 Not Found` | PASA |

## 3. Matriz preliminar Web y código
| ID | Ruta/acción | Esperado | Obtenido REAL | Estado |
|---|---|---|---|---|
| D7-08 | Web `/` y `/mascotas` | Carga datos desde API pública | Mascotas cargadas desde `petpass-la-paz-api.onrender.com` | PASA |
| D7-09 | Web carnet/historial/alertas/mapa | Navegación y GET correctos | Vistas operativas conectadas a Render | PASA |
| D7-10 | `F5` en ruta interna (`/mascotas`) | Permanece la pantalla sin 404 | Rewrite `/* -> /index.html` funcional | PASA |
| D7-11 | Web desde datos móviles (sin Wi-Fi) | Carga fuera de red local | Operativa desde red móvil externa | PASA |
| D7-12 | `npm run lint` y `npm run build` | Sin errores de lint ni compilación | ESLint limpio y build Vite exitoso | PASA |

## 4. Riesgos detectados
- Arranque frío en Render Free (demora inicial tras inactividad).
- SQLite en almacenamiento efímero (no garantiza persistencia entre redeploys).
- API académica sin autenticación real (usar únicamente datos ficticios).
- Llamada de emergencia en perfil público web es interfaz visual simulada.

## 5. Pendiente del APK definitivo (Ronda 2)
- Build ID y SHA del nuevo APK definitivo de Heidy.
- Prueba cruzada de registro ficticio `APK -> API -> Web`.
- Consolidación final de `PRUEBAS.md`, `README.md` y creación del tag web `v1.0.1`.

## 6. Git
- PR inicial (`docs/ec4-p7-public-qa`): en curso
- PR final (`docs/ec4-p7-public-qa-final`): pendiente
- Tag web `v1.0.1`: pendiente de verificar tras cierre final
