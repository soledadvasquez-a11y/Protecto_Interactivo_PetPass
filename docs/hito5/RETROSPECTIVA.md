# D07 · Retrospectiva y backlog residual
**PetPass La Paz · Hito 5 · 10/12/2026 · propuesta de síntesis para validar por el equipo**

## 1. Lo planificado frente a lo entregado
La ficha inicial planteó proteger la identidad de mascotas mediante QR, mapa de lugares y GPS Social. El objetivo de centralizar cuidado y facilitar rescate se mantiene. El producto final comprende web, API pública y APK Android, cuenta real, perfiles y carnet QR, historial, comunidad, mapas y contacto voluntario. La transmisión automática de ubicación hacia un mapa del tutor no se entregó. Se sustituyó por acciones de contacto y ubicación con autorización. No se incluyen collares físicos, pagos ni rastreo permanente.

## 2. Lecciones aprendidas con evidencia
| Problema vivido | Decisión / solución aplicada | Aprendizaje y qué haríamos distinto |
|---|---|---|
| API y móvil se desarrollaban en entornos distintos | API común, CORS y configuración de red; luego URLs públicas | Definir contrato y entornos al inicio; probar pronto desde dispositivo real. Evidencia web #73, móvil #1–2, #13. |
| Los mapas nativos presentaron dificultades en Expo Go | Leaflet/OSM y WebView en móvil, verificación de coordenadas | Prototipar dependencias nativas antes de comprometer alcance. Evidencia web #75, móvil #9; informe seguimiento Parte 7. |
| Datos y estado podían quedar inconsistentes entre pantallas | Migración SQLite, integridad relacional y reglas de alerta/pérdida | Centralizar reglas en API y añadir casos de regresión, no duplicar lógica de negocio. Web #62–70. |
| Exposición de ubicación y contacto requería consentimiento | Perfil público por UUID, preferencias shareName/sharePhone, contacto voluntario | Diseñar privacidad desde conceptualización; separar permiso del sistema de decisión de compartir. E05–E07, web #87–92, S05. |
| Integración ECM prematura en main | Revert y ramas integration/ecm, hitos I-01/I-02 | Proteger la versión estable, revisar destino de PR y validar contratos antes de merge. Web #85–87 y #96; móvil #22–24. |
| Archivo SQLite no garantizado en Render gratuito | Documentar limitación; repetir QA con cuentas nuevas y preservar trazas | Diseñar durabilidad y respaldo desde la elección de hosting. PRUEBAS.md, S05, incidencia 10/12. |
| Evidencia de gestión dispersa y feedback informal | Tablero retrospectivo y matriz por PR/commit; comparación UX | Mantener tablero, cambios y sesiones de usabilidad desde el primer hito; no reconstruir fechas ni atribuciones al final. E03–E07 y E13. |

Son aprendizajes inferidos de hechos documentados y propuestos para validación del equipo; no se afirma que existiera una ceremonia retrospectiva formal ni unanimidad registrada. Para la exposición seleccionar al menos tres: integración, privacidad y persistencia son especialmente demostrables.

## 3. Backlog residual de producto
Las prioridades siguientes son **propuestas futuras**, no prioridades históricas del tablero. P0 = bloqueo de evolución segura; P1 = alto valor; P2 = mejora complementaria. No comprometen fecha ni implementación.

| ID | Pendiente | Razón | Prioridad propuesta / criterio de aceptación futuro |
|---|---|---|---|
| PP-101 | Persistencia durable | Render efímero | P0: datos sobreviven a reinicio y redespliegue controlado |
| PP-102 | Recuperación de cuenta por correo | Sin proveedor ni flujo completo | P1: token temporal de un solo uso y expiración, sin filtrar existencia de cuenta |
| PP-103 | Notificaciones de rescate con consentimiento | Fuera del alcance de ECM | P1: opt-in, revocación y entrega comprobable |
| PP-104 | Recepción de reportes de ubicación | Contacto voluntario sin bandeja central | P1: registro solo autorizado, acceso restringido y borrado |
| PP-105 | Sincronización en tiempo real | REST se actualiza por consultas | P2: cliente refleja cambio sin recargar, con autorización |
| PP-106 | Backups y restauración | Sin garantía de respaldo durable | P0: restauración probada de datos de prueba |
| PP-107 | Automatización QA | Predominan pruebas manuales | P1: regresión API y propiedad ejecutable en CI de prueba |
| PP-108 | Evaluación formal de usabilidad | Feedback informal sin métricas | P1: protocolo, consentimiento, tareas y resultados registrados |
| PP-109 | Optimización/escalabilidad | Alcance académico limitado | P2: medir tiempos y carga, definir objetivos antes de optimizar |

## 4. Cierre de la versión
No se propone modificar el binario ni ampliar MVP antes de defensa. Los documentos y la presentación podrán añadirse con un PR documental, sin retag ni nueva APK. La siguiente etapa académica consiste en presentar, demostrar y defender; PP-096–100 son tareas de entrega, no funcionalidades pendientes. Revisar estado vigente del tablero antes de exponer porcentajes.

Fuentes: README inicial / ficha v0.1 (material histórico local), [arquitectura ECM](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/ARQUITECTURA_ECM.md), [PRUEBAS.md](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md), [PR #96](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/96), [PR móvil #9](https://github.com/heycamQC/petpass-movil/pull/9), inventario E01–E14, tablero y comparativa UX/UI. No se realizó nueva verificación de servicios.
