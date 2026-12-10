# PetPass La Paz — Hito 5 | Defensa final

**Equipo Gatos · IMU-324 · Taller de Proyectos Interactivos · II-2026**
**Producto:** v1.1.0 · **Corte documental:** 10 de diciembre de 2026.

Esta carpeta consolida evidencias técnicas, de gestión, diseño y calidad de PetPass La Paz para la defensa académica. No modifica el alcance del producto ni reemplaza los informes de pruebas originales.

## Documentos

| Documento | Contenido |
|---|---|
| [D02 · Arquitectura](ARQUITECTURA.md) | Clientes, API REST, SQLite, autenticación y despliegue |
| [D03 · Gestión y alcance](GESTION_Y_ALCANCE.md) | Roles, etapas, tablero retrospectivo y cambios del MVP |
| [D04 · Evolución UX/UI](EVOLUCION_UX_UI.pdf) | Comparación visual Figma, web y Android; copia pública depurada |
| [D05 · Contribuciones](CONTRIBUCIONES.pdf) | Aportes, estadísticas, PRs y auditoría de autoría |
| [D06 · QA y publicación](QA_PUBLICACION_LIMITACIONES.md) | Validaciones, incidencias y limitaciones |
| [D07 · Retrospectiva](RETROSPECTIVA.md) | Aprendizajes y propuestas futuras |

## Diagramas

![Arquitectura cliente-servidor](diagramas/01_arquitectura.png)

- [Modelo de datos](diagramas/02_modelo_datos.png)
- [Autenticación y autorización](diagramas/03_autenticacion.png)
- [Despliegue](diagramas/04_despliegue.png)

La carpeta `diagramas/` contiene PNG, SVG y código fuente Graphviz (`.dot`) para cada diagrama.

## Producto y evidencias originales

- [README del repositorio web/API](../../README.md) y [PRUEBAS.md](../../PRUEBAS.md).
- [Web pública](https://petpass-la-paz-web.onrender.com) y [estado de API](https://petpass-la-paz-api.onrender.com/api/health).
- [Release Web v1.1.0](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/releases/tag/v1.1.0).
- [Repositorio Android](https://github.com/heycamQC/petpass-movil) y [Release APK v1.1.0](https://github.com/heycamQC/petpass-movil/releases/tag/v1.1.0).
- [GitHub Project #1](https://github.com/users/heycamQC/projects/1): acceso sujeto a permisos del proyecto. Tablero reconstruido en Hito 5; las fechas de creación no son fechas históricas de ejecución.
- [Prototipo Figma V2](https://www.figma.com/design/8KYDrrsHLrmQjpaYsVJaRS/PETPASS_version2) y [User Flows FigJam](https://www.figma.com/board/cKTjsDPkzakRFl7Nhf1NPV/PetPass): acceso sujeto a permisos de diseño.

## Alcance de publicación

La comparación UX/UI utiliza 56 capturas del corte original. Se conservan 10 capturas complementarias (66 en total) en el archivo interno. Se ocultaron QR, campos de contacto y fondo de ubicación en la copia pública; los Word y las capturas originales no se publican. Los nombres de pila y cuentas públicas de GitHub de integrantes se mantienen como atribución académica. Las estadísticas corresponden al corte exportado, no a porcentajes de esfuerzo. La auditoría posterior confirmó cinco correcciones de atribución y el cierre de PP-093; el último conteo de tablero comprobado en consola fue 93 completadas, 7 pendientes, 9 futuras. Consultar el tablero para el estado vigente.

Los aprendizajes son una síntesis para validar por el equipo; el feedback de usuarios fue cualitativo informal. La persistencia SQLite en Render no es durable garantizada. No se realizó una nueva verificación de producción para esta publicación documental.

La presentación final en PDF se añadirá al terminar la fase de presentación.

### Presentación final - Hito 5

- [Descargar presentación final (PDF)](PRESENTACION_FINAL.pdf)

Presentación de la defensa final de PetPass La Paz,
Equipo Gatos, semestre II-2026.
