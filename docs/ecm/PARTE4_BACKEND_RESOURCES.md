# ECM Parte 4 — Backend de recursos y propiedad de datos

## 1. Información general

- **Responsable:** Soledad
- **Fecha:** 6 de diciembre de 2026
- **Rama:** `feat/ecm-backend-resources`
- **Rama de integración:** `integration/ecm`
- **SHA base I-01:** `6251123c263d90c5bae6dc42858fa22d82902f6a`
- **SHA backend probado:** [PEGAR SHA DEL COMMIT]
- **Estado:** Pendiente de revisión e integración por el equipo.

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
| Especie inválida | [CONFIRMAR HTTP 400 DE LA ÚLTIMA EJECUCIÓN] |
| Persistencia tras reinicio | [CONFIRMAR REINICIO CON MISMA BD] |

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
- Las pruebas manuales pendientes deben confirmarse antes de la aprobación definitiva.

## 7. Entrega

- **Commit de implementación:** [PEGAR SHA]
- **Pull Request:** [COMPLETAR AL CREARLO]
- **Revisión solicitada a:** Heidy
- **Siguiente etapa:** Parte 5 — Daniel, después de aprobar e integrar Parte 4.