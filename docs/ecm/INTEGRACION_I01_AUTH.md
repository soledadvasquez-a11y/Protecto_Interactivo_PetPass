# ECM — I-01: Integración de autenticación Web, API y Móvil

**Proyecto:** PetPass La Paz
**Fecha:** 06/12/2026
**Etapa:** Cierre del primer bloque de ECM (Partes 1, 2 y 3, y ajustes complementarios)
**Estado:** Validación funcional local satisfactoria según resultados manuales reportados; documentación pendiente de integración en Git al elaborar este registro.

## 1. Objetivo y alcance

Comprobar que el cliente web y la aplicación móvil pueden utilizar una misma API de autenticación y consultar los datos correspondientes al mismo tutor, sin depender de cuentas simuladas. Verificar también la independencia de sesiones, la revocación de tokens al cambiar la contraseña, el aislamiento entre perfiles y el manejo de errores de conexión.

I-01 es una validación local de integración de autenticación. No incluye la habilitación completa de mascotas, historial médico ni alertas, la publicación final de los servicios ni la generación y validación de la APK definitiva.

## 2. Responsabilidades y trazabilidad

| Actividad | Responsable | Commit de implementación | Pull Request | Estado |
|---|---|---|---|---|
| Parte 1 — Autenticación backend | Heidy | `335f8e8` | Web/API #87 | Integrada |
| Parte 2 — Autenticación web | Soledad | `624e787` | Web/API #88 | Integrada |
| Confirmación de guardado web y QA | Heidy | `75c2dba` | Web/API #88 | Integrada |
| Parte 3 — Autenticación móvil | Daniel | `a5dc284` | Móvil #22 | Integrada |
| Guía 01 — Ajustes de autenticación y UX móvil | Heidy | `58580d1` | Móvil #22 | Integrada |
| Guía 02 — Ajustes de autenticación y UX web | Heidy | `d82c73c` | Web/API #89 | Integrada |
| I-01 — Validación de integración | Heidy (ejecución manual reportada) | Documento de evidencia | Pendiente | Validación satisfactoria reportada |

La integración corresponde al trabajo del equipo; este registro no atribuye una ejecución individual de pruebas a los integrantes que no la reportaron.

### Repositorios y versiones de referencia

| Repositorio | Rama de integración | SHA de referencia | Main EC4 conservada |
|---|---|---|---|
| [PetPass Web y API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass) | `integration/ecm` | `5ebc5ea` | `d058098` |
| [PetPass Móvil](https://github.com/heycamQC/petpass-movil) | `integration/ecm` | `1485cf0` | `3160b39` |

Pull Requests: [#87 backend](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/87), [#88 web](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/88), [#89 ajustes web](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/89), [#22 móvil](https://github.com/heycamQC/petpass-movil/pull/22).

Los comandos de verificación posteriores al merge confirmaron la presencia de los commits de implementación y la igualdad del contenido integrado con los commits de código probados (`d82c73c` y `58580d1`). La comparación de `origin/main` web contra `09b05ac` y de `origin/main` móvil contra `3160b39` no mostró diferencias de contenido. En web se conserva el historial del incidente previo de merge/reversión; no se afirma igualdad de SHA con `09b05ac`.

## 3. Arquitectura y entorno local

```mermaid
flowchart TD
    W[Web: React + Vite] -->|HTTP / JSON| A[API REST: Express]
    M[Movil: React Native + Expo] -->|HTTP / JSON| A
    A --> D[(SQLite)]
```

| Componente | Configuración de pruebas |
|---|---|
| Web | React + Vite; navegador en Windows; `VITE_API_URL=http://localhost:3000` |
| Móvil | React Native + Expo Go Android; `EXPO_PUBLIC_API_URL=http://192.168.10.109:3000` |
| URL web para móvil | `EXPO_PUBLIC_WEB_URL=http://192.168.10.109:5173` |
| Backend | Express, puerto 3000 |
| Datos | SQLite local de pruebas compartida por ambos clientes |
| Sesiones web | Token en sessionStorage |
| Sesiones móvil | Token en SecureStore |

La IPv4 indicada corresponde al entorno local de pruebas y puede variar. Las variables locales no deben incorporarse a Git. Se mantuvo la API de pruebas en funcionamiento; las URLs observadas y las pruebas cruzadas respaldan que ambos clientes utilizaron el mismo servicio. No se realizó una inspección independiente del archivo SQLite activo en esta sesión de I-01.

### Verificación inicial reportada

- `git rev-parse --short HEAD` web: `5ebc5ea`.
- `git status -sb` móvil: `integration/ecm...origin/integration/ecm`.
- `git rev-parse --short HEAD` móvil: `1485cf0`.
- `GET http://localhost:3000/api/health`: `status: ok`.
- `GET http://localhost:3000/api/auth/me` sin token: HTTP 401, `{"error":"Inicia sesión para continuar"}`.

### Contrato de autenticación utilizado

| Método | Ruta | Finalidad |
|---|---|---|
| POST | `/api/auth/register` | Registro de tutor |
| POST | `/api/auth/login` | Inicio de sesión |
| GET | `/api/auth/me` | Consulta de perfil autenticado |
| PUT | `/api/auth/me` | Actualización de perfil |
| PUT | `/api/auth/password` | Cambio de contraseña y revocación de sesiones |
| POST | `/api/auth/logout` | Cierre de la sesión actual |

El acceso autenticado utiliza un token Bearer. La consulta del perfil al entrar a Mi Cuenta o mediante Actualizar datos permite obtener los cambios realizados desde el otro cliente. No se utiliza sincronización en tiempo real.

## 4. Estrategia y origen de evidencias

Se aprovecharon las verificaciones manuales previas de las dos guías, realizadas en el mismo entorno de API local. El código de cada cliente que se integró coincide con el respectivo código probado. Parte de las pruebas cruzadas de la Guía 01 se realizaron antes de incorporar los ajustes web de la Guía 02; se conservan como evidencia histórica de ese comportamiento, no como una repetición íntegra de todos los casos sobre el par final de commits.

| Documento de referencia | Resultado reportado | Ubicación |
|---|---:|---|
| Parte 3 y complemento Guía 01 | 91/91 verificaciones manuales | Móvil: `docs/ecm/PARTE3_MOVIL_AUTH.md` |
| Guía 02 — Ajustes web | 107/107 verificaciones manuales | Web/API: `docs/ecm/AJUSTES_AUTH_UX_WEB.md` |
| Total de comprobaciones previas | 198 | 17 bloques de QA |

En I-01 se reforzaron tres casos con siete comprobaciones adicionales. Las confirmaciones se registraron mediante los reportes del usuario durante las pruebas guiadas. No se dispone de un registro automatizado de cada petición ni de capturas individuales de todos los casos. No son 198 pruebas automatizadas independientes y no deben sumarse nuevamente las evidencias reutilizadas como si fueran nuevas ejecuciones.

## 5. Matriz consolidada de integración I-01

**PASA (reportado):** resultado satisfactorio confirmado por la responsable de las pruebas. **Origen previo:** evidencia reutilizada. **Origen I-01:** comprobaciones complementarias nuevas reportadas.

| ID | Caso | Resultado esperado | Resultado reportado | Origen | Estado |
|---|---|---|---|---|---|
| I01-01 | Registro web → Login móvil | La cuenta registrada en web permite entrar en móvil | Acceso satisfactorio | WEB-F, previo | PASA |
| I01-02 | Registro móvil → Login web | La cuenta registrada en móvil permite entrar en web | Acceso satisfactorio | WEB-A, previo | PASA |
| I01-03 | Correo duplicado entre plataformas | Ambos clientes rechazan un correo existente | Rechazo en ambos sentidos | I-01, nuevo | PASA |
| I01-04 | Datos personales compartidos | Ambos clientes muestran el perfil del mismo tutor | Datos coincidentes al consultar perfil | UX-F / WEB-F, previo | PASA |
| I01-05 | Actualizar perfil Web → Móvil | Los cambios aparecen al entrar a Mi Cuenta sin Reload | Actualización satisfactoria | UX-F, previo | PASA |
| I01-06 | Actualizar perfil Móvil → Web | Los cambios aparecen al entrar a Mi Cuenta sin F5 | Actualización satisfactoria | WEB-F, previo | PASA |
| I01-07 | Sesiones simultáneas | Ambos clientes pueden mantener una sesión del mismo tutor | Sesiones simultáneas operativas | UX-F / WEB-F, previo | PASA |
| I01-08 | Cambio de contraseña web | El móvil detecta la revocación en la siguiente consulta protegida | Sesión móvil invalidada y nuevo acceso posible | WEB-G, previo | PASA |
| I01-09 | Cambio de contraseña móvil | La web detecta la revocación en la siguiente consulta protegida | Sesión web invalidada y nuevo acceso posible | UX-G, previo | PASA |
| I01-10 | Cierre de sesión independiente | Cerrar un cliente no invalida el otro | Independencia comprobada en ambos sentidos | I-01, nuevo | PASA |
| I01-11 | Restauración de sesión | Persiste la sesión válida al reabrir Expo Go o recargar web | Sesiones recuperadas | UX-H / WEB-I, previo | PASA |
| I01-12 | Aislamiento entre tutores | Cambios de un perfil no alteran el otro; cambio de cuenta sin datos residuales | Aislamiento de perfiles confirmado | I-01, nuevo | PASA |
| I01-13 | Pérdida de conexión | Aviso visible, conservación de sesión y recuperación | Recuperación satisfactoria | UX-H / WEB-I, previo | PASA |
| I01-14 | Rutas privadas | No permite volver a pantallas privadas tras cerrar sesión | Protección funcional reportada | UX-H / WEB-I, previo | PASA |
| I01-15 | Limitaciones temporales | Manejo controlado de recursos restringidos y recuperación de contraseña no habilitada | Mensajes adecuados reportados | UX-H / WEB-I, previo | PASA |

**Resultado consolidado:** 15/15 casos con resultado satisfactorio reportado (12 con evidencia previa y 3 reforzados en I-01). No se reportaron fallos nuevos. El resultado no equivale a una auditoría de seguridad integral.

## 6. Comprobaciones complementarias de I-01

| Subcaso | Comprobación | Estado reportado |
|---|---|---|
| I01-03a | Web rechaza registrar un correo creado desde móvil | PASA |
| I01-03b | Móvil rechaza registrar un correo creado desde web | PASA |
| I01-10a | Cerrar sesión en web no invalida la sesión móvil | PASA |
| I01-10b | Cerrar sesión en móvil no invalida la sesión web | PASA |
| I01-12a | Modificar el Tutor A no altera los datos del Tutor B | PASA |
| I01-12b | Modificar el Tutor B no altera los datos del Tutor A | PASA |
| I01-12c | Cambiar de cuenta no conserva datos del tutor anterior | PASA |

**Resultado:** 7/7 comprobaciones complementarias satisfactorias, según confirmación del 06/12/2026. Se utilizaron cuentas ficticias de pruebas; no se incluyen contraseñas, tokens ni datos personales en este registro.

## 7. Observaciones y cierre funcional

| Observación | Resolución reportada | Evidencia |
|---|---|---|
| OBS-M01 | Actualización Web → Móvil sin Reload | UX-F |
| OBS-M01B | Actualización Móvil → Web sin F5 | WEB-F |
| OBS-M02 | Mensaje de guardado móvil visible | UX-E |
| OBS-UX01 | Altura uniforme de campos móvil | UX-A y corrección posterior |
| OBS-UX02 | Comportamiento del teclado móvil corregido | UX-A y corrección posterior |
| Confirmación de guardado web | Mejora anterior conservada | WEB-E |
| Huella decorativa web | Superposición corregida | WEB-H |
| M-11 de Parte 3 | Revocación de sesión móvil al cambiar contraseña desde web, detectada en la siguiente consulta | WEB-G / I01-08 |

No se requirieron cambios de código adicionales en I-01 según los resultados reportados. M-11 se considera satisfecha en el alcance descrito, sin esperar una revocación visible instantánea en un cliente que todavía no ha consultado la API.

## 8. Limitaciones y criterios de salida

- Los recursos de mascotas, historial médico y alertas siguen temporalmente restringidos hasta la Parte 4. Manejar correctamente un HTTP 503 intencional no equivale a validar el CRUD ni el aislamiento de esos recursos.
- La recuperación de contraseña por correo no está habilitada. Se conserva el aviso informativo sin simular un envío.
- La actualización del perfil se realiza mediante consultas a la API; no es sincronización en tiempo real.
- La restauración de sesión depende de la validez del token y del almacenamiento de cada cliente. La revocación se detecta en la siguiente consulta protegida.
- Las verificaciones son locales y reportadas manualmente. No se realizó una nueva ejecución automatizada de toda la matriz sobre los dos SHA finales.
- Persistencia de datos en producción, HTTPS, servicios públicos, APK definitiva, pruebas con datos móviles y seguridad de propiedad de recursos siguen pendientes.
- La documentación original de cada integrante debe conservarse. No se modifica `main` ni se publica una nueva versión durante I-01.

## 9. Siguiente bloque del Plan Maestro ECM

| Parte | Responsable | Alcance general |
|---|---|---|
| Parte 4 | Heidy | Backend de recursos, asociación a tutores, autorización y acceso público controlado |
| Parte 5 | Soledad | Adaptaciones y mejoras funcionales web |
| Parte 6 | Daniel | Adaptaciones y mejoras funcionales móvil |
| Parte 7 | Equipo | Integración final, QA de publicación, documentación y APK definitiva |

La Parte 4 debe definir el contrato de recursos y las reglas de propiedad antes de integrar las modificaciones de ambos clientes. Los detalles de ejecución se regirán por el Plan Maestro y las guías de cada parte, no por este documento de cierre de autenticación.

## 10. Conclusión

I-01 presenta 15 de 15 casos de integración con resultado satisfactorio reportado, de los cuales 12 reutilizan evidencia anterior y 3 fueron reforzados mediante siete comprobaciones complementarias. Se conserva el historial de aportes del equipo y el contenido EC4 en las ramas main de ambos repositorios.

La validación local de autenticación queda funcionalmente cerrada según las pruebas manuales reportadas. El cierre documental requiere incorporar este registro en `docs/ecm/INTEGRACION_I01_AUTH.md` del repositorio web/API e integrarlo mediante un Pull Request hacia `integration/ecm`. Después de verificar dicha integración, se podrá avanzar al siguiente bloque del Plan Maestro sin publicar aún la versión final.
