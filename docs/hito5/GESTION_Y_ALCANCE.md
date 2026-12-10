# D03 · Gestión y evolución del alcance
**PetPass La Paz · Equipo Gatos · IMU-324 · Hito 5 · 10/12/2026**

## 1. Organización y enfoque
La ficha inicial v0.1 (25/08/2026) plantea un enfoque ágil-adaptativo. Se adoptó Scrum como marco de referencia, con Product Goal, roles y trabajo incremental. El equipo organizó bloques, guías individuales, ramas, integración y pruebas. No existe evidencia suficiente para reconstruir fechas exactas de sprints, ceremonias, velocidad o burndown; las etapas académicas no se presentan como sprints formales.

| Integrante | Rol | Responsabilidad general y evidencia |
|---|---|---|
| Heidy | Product Owner y desarrollo | Coordinación de guías, diseño, web, SQLite, sistema visual móvil, auth backend, APK e integración. Web #46, #62, #87, #96; móvil #3, #6, #9, #23, #25. |
| Daniel | Scrum Master y desarrollo | API Express, integración flujos, alertas, CRUD y autenticación móvil, publicación API y QA. Web #42–45, #64, #66, #78, #81–82; móvil #5, #7, #10, #22. |
| Soledad | Developer | Interfaces, integración, historial SQLite, navegación móvil, recursos backend, QA y mejoras web. Web #48, #50, #52, #55, #63, #65, #68, #77, #92, #94; móvil #3, #4, #8, #9, #13, #20, #26–27. |

La autoría de PR no equivale a autoría exclusiva: móvil #3 reúne commits de los tres; móvil #9 de Heidy y Soledad; web #88 de Soledad y Heidy; móvil #22 de Daniel y Heidy. Consultar D05 para atribución fina.

## 2. Hitos y entregables
| Etapa | Resultado consolidado | Evidencia |
|---|---|---|
| EC1 | Problema, hipótesis de usuario, flujos, prototipo y sistema visual | Ficha inicial, proto-persona, inventario de interfaces, Figma/FigJam |
| EC2 | Handoff, React/Vite, datos e interacción, API REST, migración SQLite | Handoffs M2–M6; web #1–72 fusionados según exportación |
| EC3 | App Expo, conexión API, CRUD, historial, alertas, migración, funciones nativas y QA | Móvil #1–12 y web #73–75 |
| EC4 | Web y API públicas, APK y validaciones | Web #76–84, móvil #13–21, documentación EC4 |
| ECM | Autenticación real, propiedad de recursos, privacidad, carnet exportable, mejoras y versión 1.1.0 | Web #85–99, móvil #22–28 (solo fusionados existentes), I-01/I-02 |
| Hito 5 | Consolidación retrospectiva y defensa | Tablero, E01–E14, documentos D01–D07; presentación/demo pendientes |

## 3. Gestión de trabajo e integración
Las actividades se dividieron por dependencias: API/contrato antes de integración de clientes; esquemas antes de persistencia; fundamentos Expo antes de migrar pantallas; servicios públicos antes del APK. En ECM se utilizaron ramas de integración `integration/ecm` y bloques de auth y recursos (I-01/I-02), con validaciones antes de llevar cambios a `main`. El incidente de merge anticipado de auth web/API se corrigió mediante revert y posterior integración: web #85–87 y #96. Se conservó la versión estable mientras avanzaban las mejoras.

El backlog histórico no contiene prioridades originales verificables para todas las tareas. Por eso se usa `Sin prioridad registrada`; la secuencia técnica permite explicar dependencias sin inventar prioridades de sprint. La propuesta actual para el backlog futuro prioriza durabilidad, seguridad y funcionamiento antes de funciones nuevas; no se afirma que haya sido una priorización registrada en el pasado.

## 4. Tablero y trazabilidad
[GitHub Project #1](https://github.com/users/heycamQC/projects/1) — cuatro vistas: Kanban, Product Backlog, Evolución del semestre, Contribuciones individuales. 109 tarjetas internas (draft issues), IDs PP-001–PP-109, ocho campos personalizados más Status; nueve bloques. La fecha de creación de las tarjetas corresponde a la reconstrucción de Hito 5, no a la ejecución original.

| Bloque | Actividades |
|---|---:|
| Conceptualización y UX/UI | 10 |
| Handoff y frontend web | 13 |
| API REST e integración | 10 |
| Persistencia SQLite | 9 |
| Desarrollo móvil EC3 | 14 |
| Publicación EC4 | 10 |
| Mejoras ECM | 22 |
| Hito 5 y defensa | 12 |
| Mejoras futuras | 9 |
| Total | 109 |

Último corte confirmado por salida de PowerShell: 93 completadas, 7 pendientes y 9 futuras; PP-093 cerrada. PP-094 y PP-095 tienen materiales listos; su cierre llevaría a 95/5/9 si no hay otros cambios. PP-096 corresponde al documento maestro y debe cerrarse tras revisión del equipo; no se declara actualizado. No reejecutar el importador original con `-Apply`, porque revertiría correcciones. Verificar acceso docente y guardar evidencia de vistas antes de publicar.

## 5. Cambios de alcance y criterios de decisión
| Propuesta / situación inicial | Resultado v1.1.0 | Motivo o criterio documentado / reconstruido |
|---|---|---|
| MVP móvil centrado en QR y mapa | Web + APK con API común, historial y alertas | Evolución académica incremental EC2–EC4, contrato compartido |
| GPS Social automático al mapa del tutor | Perfil público, llamada/WhatsApp si autorizados, preparar y compartir ubicación voluntariamente | Privacidad, consentimiento y alcance técnico; feedback cualitativo reportado |
| Mapa nativo | Mapa interactivo Leaflet/OSM; WebView móvil | Dificultades de visualización en Expo Go, alternativa funcional documentada |
| Datos iniciales de demostración y auth simulada | SQLite y autenticación ECM, recursos de cuenta con control de propiedad | Evitar mezcla de datos de diferentes tutores y respaldar privacidad |
| Carnet visible/QR | PDF web e impresión, PNG móvil y enlace público | Portabilidad del carnet sin exigir el mismo mecanismo de exportación en ambos clientes |
| Persistencia en archivo SQLite | Conservación entre consultas, no durabilidad garantizada en Render gratuito | Restricción de alojamiento; pérdida observada compatible con reinicialización |

La retroalimentación externa no dispone de registros formales por participante; no afirmar que un comentario específico causó cada cambio ni que el docente aprobó formalmente un cambio si no consta. La decisión sobre GPS no equivale a notificaciones push o rastreo en vivo.

## 6. Pendientes y control final
El backlog residual de producto (PP-101–109) incluye persistencia durable, recuperación de contraseña por correo, notificaciones de rescate con consentimiento, recepción de reportes de ubicación, sincronización en tiempo real, backups, automatización QA, evaluación formal de usabilidad y optimización/escalabilidad. Las tareas de defensa PP-096–100 no son deuda funcional del MVP. Consultar D07 para propuestas de prioridad y razones.

## 7. Evidencias para exposición
- Mostrar el tablero agrupado por etapa y contribución, no leer las 109 tarjetas.
- Mostrar un caso de dependencia real (móvil #3 o I-01) y un cambio de alcance (GPS).
- Comparar Figma con una captura final y aclarar límites de evidencia de usuarios.
- Referencias: ficha inicial v0.1, README inicial, guías de coordinación SQLite/EC3 y ECM, [I-01](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/INTEGRACION_I01_AUTH.md), [I-02](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/INTEGRACION_I02.md), exportaciones PR y D05. Corte retrospectivo; no verificación remota nueva.
