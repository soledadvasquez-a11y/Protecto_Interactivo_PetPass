# ECM Parte 4 — Backend de recursos y propiedad de datos

## 1. Información general

- **Responsable:** Soledad
- **Fecha:** 6 de diciembre de 2026
- **Rama:** `feat/ecm-backend-resources`
- **Rama de integración:** `integration/ecm`
- **SHA base I-01:** `6251123c263d90c5bae6dc42858fa22d82902f6a`
- **SHA backend probado (revalidación local de Heidy):** `3c82e993d3beccd6e0afe2cd1cf708c6b0988ff7`
- **Estado:** Integrado mediante PR #92; QA HTTP y migraciones revalidadas. La evidencia local del reinicio del servidor requiere confirmación expresa (véase sección 8).

## 2. Entorno

- Node.js: v24.22.3
- npm: v11.19.1
- Dependencias: 67 paquetes instalados, 0 vulnerabilidades reportadas
- API: `http://localhost:3000`
- SQLite: base temporal independiente definida mediante `DB_PATH`
- `DEMO_SEED=0`
- Datos ficticios de prueba

## 3. Implementación

Se actualizaron 15 archivos del backend para incorporar:

- Propiedad de mascotas por tutor autenticado.
- Control de acceso al historial médico.
- Creación, edición y eliminación de alertas propias.
- Perfiles públicos de mascotas mediante UUID.
- Consentimientos independientes para compartir nombre y teléfono.
- Sincronización del estado de mascota perdida.
- Validaciones de fechas, fotos e identificadores.
- Migraciones SQLite y pruebas automatizadas.

## 4. Resultados de QA

| Prueba | Resultado |
|---|---|
| `qa-migration.mjs` | PASA — 2 comprobaciones |
| `qa-auth.mjs` | PASA — 28 respuestas HTTP |
| `qa-resources.mjs` | PASA — 61 respuestas HTTP |
| GET `/api/health` | HTTP 200 |
| GET `/api/mascotas` sin token | HTTP 401 |
| GET `/api/alertas` sin token | HTTP 200 |
| UUID inexistente | HTTP 404 |
| Consentimientos independientes | PASA — 3 comprobaciones manuales |
| Especie inválida | PASA — HTTP 400 al enviar `Conejo` (revalidación de Heidy) |
| Persistencia tras reinicio | PASA según matriz de Soledad; Heidy verificó recuperación de sesión, mascota y UUID. Reinicio con el mismo DB_PATH pendiente de confirmación expresa. |

## 5. Matriz de aceptación

| Caso | Estado |
|---|---|
| P4-01 — Migración incremental | PASA |
| P4-02 — Semillas sin reinserción | PASA |
| P4-03 — Autenticación sin regresiones | PASA |
| P4-04 — Consultas de mascotas por tutor | PASA |
| P4-05 — Protección frente a tutor ajeno | PASA |
| P4-06 — Protección de propietario y UUID | PASA |
| P4-07 — Validaciones de datos | PASA |
| P4-08 — Fotografías | PASA |
| P4-09 — Propiedad del historial médico | PASA |
| P4-10 — Fechas inválidas | PASA |
| P4-11 — Edición y eliminación de historial | PASA |
| P4-12 — Perfil público UUID | PASA |
| P4-13 — Consentimientos | PASA |
| P4-14 — Feed público y filtro mine | PASA |
| P4-15 — Alertas protegidas | PASA |
| P4-16 — Estado perdido | PASA |
| P4-17 — Reactivación de alertas | PASA |
| P4-18 — Eliminación relacionada | PASA |
| P4-19 — Health y lugares públicos | PASA |
| P4-20 — Persistencia | PASA — mascota y UUID conservados tras reinicio |

## 6. Limitaciones y observaciones

- Se realizaron pruebas contra una API local y SQLite de pruebas.
- No se ejecutaron pruebas visuales completas de Web o Mobile.
- No se modificó Render, EAS ni la APK.
- Los módulos de frontend y móvil requieren pruebas integradas posteriores.
- No se utilizaron datos reales de tutores.
- La salida de la revalidación local confirma la recuperación de datos; falta confirmar expresamente que entre ambas consultas se reinició el proceso con el mismo `DB_PATH`. La persistencia local no garantiza la persistencia del almacenamiento efímero de Render.

## 7. Entrega

- **Commit de implementación:** `a0fcaa3`
- **Commit de documentación original:** `6c7d1048955e55f123b350e8f9615d9da5b450e2`
- **Commit de integración:** `3c82e993d3beccd6e0afe2cd1cf708c6b0988ff7`
- **Pull Request:** [#92](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/92) — fusionado a `integration/ecm`
- **Revisión solicitada a:** Heidy
- **Siguiente etapa:** Parte 5 — Daniel, después de aprobar e integrar Parte 4.

## 8. Revalidación independiente y cierre de integración

**Responsable de la revalidación:** Heidy. Se conserva la implementación y la matriz original de Soledad; esta sección registra las comprobaciones adicionales, sin atribuirlas a la autora original.

### Trazabilidad

- Base I-01: `6251123`.
- PR #92: 16 archivos afectados (9 modificados, 7 nuevos, 0 eliminados).
- HEAD local probado: `3c82e99`; `git status --short` sin salida.
- `main` remoto: `d058098`; `git diff --stat 09b05ac origin/main` sin diferencias.

### Pruebas locales ejecutadas

| Verificación | Resultado observado |
|---|---|
| Health, mascotas sin token y alertas públicas | PASA — 200, 401 y 200 respectivamente |
| `node scripts/qa-auth.mjs` | PASA — 28/28 respuestas HTTP y aserciones |
| `node scripts/qa-resources.mjs` | PASA — 61/61 respuestas HTTP y aserciones |
| `node scripts/qa-migration.mjs` | PASA — 2/2: migración incremental y semilla ficticia sin reinserción |
| Registro de tutor ficticio adicional | PASA |
| Especie `Conejo` | PASA — HTTP 400, `Especie no válido` |
| Creación de mascota válida | PASA — ID y UUID generados por la API |
| Perfil público sin consentimientos | PASA — nombre y teléfono del tutor nulos |
| Nueva consulta con la misma sesión | PASA — usuario recuperado |
| Nueva consulta de mascota | PASA — mismo ID, UUID y nombre (`True` en las tres comparaciones) |
| Nueva consulta de perfil público | PASA — mismo UUID y datos públicos, sin contacto del tutor |
| Reinicio del proceso con la misma SQLite | Pendiente de confirmación expresa en esta revalidación; la matriz original de Soledad lo reporta como PASA |

Las dos suites suman 89 verificaciones HTTP reportadas por los scripts, más tres consultas iniciales y dos comprobaciones de migración. Las comprobaciones complementarias se registran por separado; no se contabilizan como nuevas suites. No se incluyen contraseñas ni tokens en este documento.

### Observaciones y siguiente etapa

- El mensaje `Especie no válido` puede pulirse gramaticalmente en una intervención posterior; el rechazo HTTP es correcto.
- No se requieren cambios funcionales en la Parte 4 por los resultados observados.
- Parte 5 (Daniel): crear `feat/ecm-web-enhancements` desde `integration/ecm` actualizado tras el cierre documental. Conservar el contrato de API, repetir las pruebas indicadas en su guía y dirigir el PR a `integration/ecm`.
- Mantener `main`, Render y la APK EC4 sin cambios hasta la publicación coordinada de la Parte 7.
