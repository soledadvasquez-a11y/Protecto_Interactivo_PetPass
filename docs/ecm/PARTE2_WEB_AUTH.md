# ECM — Parte 2: Usuarios y autenticación web

**Proyecto:** PetPass La Paz · IMU-324
**Responsable de implementación:** Soledad
**Integración, QA local y ajuste OBS-01:** Heidy
**Fecha de verificación:** 5 de diciembre de 2026 (hora Bolivia)
**Repositorio:** `soledadvasquez-a11y/Protecto_Interactivo_PetPass`
**Rama de trabajo:** `feat/ecm-web-auth`
**Destino del PR:** `integration/ecm` (no `main`)
**Estado:** código auditado, pruebas principales y complementarias reportadas satisfactorias; confirmación visual OBS-01 y PR pendientes al redactar.

## 1. Objetivo y alcance

Conectar el registro, login, sesión, Home y Mi Cuenta de la plataforma web con el backend real de la Parte 1, respetando ECM-02. El usuario puede consultar y editar su perfil, cambiar su contraseña y cerrar sesión. Se protegen las rutas privadas y se conservan los componentes existentes. No se habilita recuperación por correo sin proveedor ni se modifica la API pública de Render.

## 2. Trazabilidad Git

| Referencia | SHA / resultado |
|---|---|
| Base inicial ECM Web/API | `09b05ac` |
| Implementación backend Parte 1 | `335f8e8` |
| Backend integrado (PR #87) | `577d216` |
| Implementación original web de Soledad | `624e787` |
| Merge local de integración hacia la rama web | `01417b8` |
| Conflictos de merge | Ninguno reportado; estrategia `ort` |
| PR Parte 2 | Pendiente de apertura o confirmación del PR existente |
| SHA definitivo integrado | Pendiente |

La implementación de Soledad añadió tres archivos y modificó ocho (895 inserciones y 300 eliminaciones), sin intervenir el backend. El merge local incorporó la Parte 1 a la rama web para pruebas. No se efectuó el merge definitivo a `integration/ecm` durante la elaboración de este registro.

## 3. Archivos del frente web

| Archivo | Acción | Responsabilidad |
|---|---|---|
| `src/App.jsx` | Modificado | Proveedor y rutas públicas/privadas |
| `src/auth/AuthContext.js` | Nuevo | Contexto compartido |
| `src/auth/AuthProvider.jsx` | Nuevo | Sesiones, restauración y operaciones de cuenta |
| `src/auth/RequireAuth.jsx` | Nuevo | Protección de navegación |
| `src/utils/apiFetch.js` | Modificado | Cliente HTTP y token Bearer |
| `src/layouts/MainLayout.jsx` | Modificado | Navegación y logout |
| `src/pages/LoginPage.jsx` | Modificado | Login real |
| `src/pages/RegisterTutorPage.jsx` | Modificado | Registro real |
| `src/pages/ForgotPasswordPage.jsx` | Modificado | Aviso de recuperación no disponible |
| `src/pages/HomePage.jsx` | Modificado | Nombre del tutor autenticado |
| `src/pages/AccountPage.jsx` | Modificado | Perfil, consentimientos, cambio de contraseña, logout y ajuste OBS-01 |
| `src/pages/AccountPage.css` | Modificado por Heidy en QA | Estilo del mensaje de éxito OBS-01 |
| `docs/ecm/PARTE2_WEB_AUTH.md` | Nuevo | Evidencias y cierre documental |

No se añadieron dependencias para la Parte 2. Los cambios de backend que aparecen en el historial del merge local pertenecen a la Parte 1, no a la autoría de Soledad.

## 4. Contrato API

| Método | Ruta | Uso |
|---|---|---|
| POST | `/api/auth/register` | Crear cuenta |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/auth/me` | Consultar/restaurar cuenta |
| PUT | `/api/auth/me` | Actualizar perfil y consentimientos |
| PUT | `/api/auth/password` | Cambiar contraseña y revocar sesiones |
| POST | `/api/auth/logout` | Revocar sesión actual |

La autenticación utiliza `Authorization: Bearer <token>`. La sesión web se conserva mediante `sessionStorage` al recargar la pestaña. No se almacenan contraseñas en el cliente.

## 5. Entorno y ejecución local

- Windows, PowerShell, navegador de escritorio (versión no registrada en esta sesión de QA).
- Vite 8.3.4; versión exacta de Node/npm del frontend no registrada en las salidas compartidas de esta prueba.
- API de Parte 1 integrada en `577d216`, incorporada a la rama web en `01417b8`.
- Base SQLite de pruebas independiente y cuentas ficticias. No se usó producción para estas pruebas.

Terminal backend, desde `backend/`:

```powershell
npm ci
$env:PORT = '3000'
$env:DB_PATH = Join-Path (Get-Location).Path 'petpass-ecm-test.db'
$env:DEMO_SEED = '0'
npm run dev
```

Terminal frontend, desde la raíz, con `.env.local` que contiene `VITE_API_URL=http://localhost:3000`:

```powershell
npm ci
npm run lint
npm run build
npm run dev
```

## 6. Resultados de QA

Resultados basados en las salidas de terminal compartidas y las pruebas de navegador reportadas por Heidy. Las capturas aportadas durante la revisión corresponden a Home y Mi Cuenta; no se adjuntan imágenes ni credenciales a este archivo. PASS significa resultado esperado reportado/observado; no implica una ejecución automatizada de todas las pruebas.

| ID | Prueba / esperado | Obtenido | Estado | Evidencia |
|---|---|---|---|---|
| P2-01 | Health API disponible | `status: ok` | PASS | Terminal `Invoke-RestMethod` |
| P2-02 | Cuenta sin token rechazada | HTTP 401, mensaje de inicio de sesión | PASS | Terminal `curl.exe -i` |
| P2-03 | Lint sin errores | ESLint finalizó sin errores reportados | PASS | Terminal |
| P2-04 | Build satisfactorio | 95 módulos; 352 ms inicialmente | PASS | Terminal Vite |
| P2-05 | Registro de tutor | Registro y acceso al Home | PASS | Reporte y captura Home |
| P2-06 | Nombre real en Home | Nombre de la cuenta registrada | PASS | Captura Home |
| P2-07 | Sesión al recargar | Permanece autenticado | PASS | Reporte de QA |
| P2-08 | Consultar Mi Cuenta | Datos registrados; correo no editable | PASS | Capturas Mi Cuenta |
| P2-09 | Editar datos y consentimientos | Datos persistidos y nombre actualizado en Home | PASS con observación OBS-01 | Reporte de QA |
| P2-10 | Cambio de contraseña | Cambio y salida automática; datos conservados | PASS | Reporte de QA |
| P2-11 | Login válido/inválido | Clave anterior rechazada; nueva aceptada | PASS | Reporte de QA |
| P2-12 | Cierre manual de sesión | Regresa a Login | PASS | Reporte de QA |
| P2-13 | Rutas privadas después del logout | URL directa y navegación atrás bloqueadas | PASS | Reporte de QA |
| P2-14 | Dos cuentas independientes | Cada tutor conserva sus datos y consentimientos | PASS | Reporte de QA |
| P2-15 | Correo duplicado | Registro rechazado | PASS | Reporte de QA |
| P2-16 | Recuperación por correo no disponible | Aviso sin simular envío | PASS | Reporte de QA |
| P2-17 | Logout desde menú lateral | Regresa a Login | PASS | Reporte de QA |
| P2-18 | Mapa con sesión | Conserva funcionamiento anterior | PASS | Reporte de QA |

**Balance:** 14 verificaciones principales y 4 complementarias realizadas, sin fallos críticos detectados en ellas; P2-09 con observación de retroalimentación visual. No se afirma que todos los casos adicionales del plan maestro hayan sido ejecutados.

## 7. Ajuste OBS-01 y regresión técnica

Al guardar datos personales, los cambios persistían, pero no se percibía el mensaje de confirmación. La implementación original ya definía `setMessage('Tus datos se guardaron correctamente.')`. Durante la revisión, Heidy trasladó el mensaje junto al botón de guardar y añadió un estilo específico en `AccountPage.css`.

| Verificación posterior al ajuste | Resultado |
|---|---|
| `npm run lint` | PASS, sin errores reportados |
| `npm run build` | PASS, 95 módulos, 299 ms |
| `git diff --check` | Sin diferencias de formato reportadas |
| Cambios del ajuste | 2 archivos; 23 inserciones, 5 eliminaciones |
| Confirmación visual del mensaje tras guardar | PENDIENTE de confirmación final en navegador |

Antes de aprobar el PR, guardar un cambio desde Mi Cuenta, comprobar el mensaje junto al botón y verificar que el dato permanece al recargar. Actualizar el resultado pendiente de esta tabla solamente tras realizar la prueba.

## 8. Limitaciones y pendientes

- Mascotas, historial y alertas: bloqueo temporal HTTP 503 hasta Parte 4. La propiedad de recursos y el perfil público definitivo se validarán en el segundo bloque.
- Recuperación mediante correo real: no habilitada; no se simula envío.
- OBS-02: huella superpuesta al nombre del tutor en Home; Parte 5.
- OBS-03: ancho desigual del campo Zona; Parte 5.
- OBS-04: contraste y distribución visual de Mi Cuenta; Parte 5.
- `npm ci` reportó 6 vulnerabilidades (3 moderadas, 2 altas y 1 crítica). Pendiente de analizar `npm audit` y el impacto en producción antes de publicar ECM; no se ejecutó una actualización automática de dependencias durante esta revisión.
- QA complementario del contrato: prueba cruzada web/móvil contra la misma instancia API, revocación cruzada, interrupción de red y prevención de solicitudes duplicadas en navegador no confirmadas en este registro. Ejecutarlas y documentarlas según corresponda antes del cierre I-01.

## 9. Integración y entrega

La rama `feat/ecm-web-auth` se actualizó desde `origin/integration/ecm` sin conflictos. Después del QA y de confirmar OBS-01, subir el ajuste y esta documentación a la misma rama, revisar el diff del PR y fusionar únicamente hacia `integration/ecm`. No modificar `main` ni publicar en Render en esta etapa.

PR: pendiente de registrar URL real. SHA integrado: pendiente de registrar después del merge. El cierre de Parte 2 no sustituye la aprobación de I-01, que requiere la integración y prueba conjunta de Parte 3.
