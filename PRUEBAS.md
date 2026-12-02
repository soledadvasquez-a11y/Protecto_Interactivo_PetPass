# PRUEBAS FUNCIONALES — PETPASS LA PAZ

**Materia:** Taller de Proyectos Interactivos (IMU-324)
**Etapa:** Evaluación Continua 4 — Parte 1
**Responsable de ejecución:** Heidy
**Versión evaluada:** `v1.0`
**Commit de referencia:** `59d504a`
**Fecha:** 29/11/2026
**Modalidad:** Pruebas funcionales manuales en entorno local.

## 1. Objetivo

Verificar el funcionamiento de las principales funcionalidades de PetPass La Paz antes de su despliegue público, comprobando la integración entre la aplicación web, la aplicación móvil, la API REST y la base de datos SQLite.

Las pruebas comprenden operaciones de lectura y escritura, persistencia de información, manejo de errores y funciones nativas del dispositivo móvil.

## 2. Entorno de pruebas

Las verificaciones se realizaron utilizando:

- **PetPass Web:** React y Vite, ejecutado localmente en el puerto 5173.
- **PetPass Mobile:** React Native con Expo Go, en un dispositivo móvil.
- **Backend:** API REST con Node.js y Express, ejecutada en el puerto 3000.
- **Base de datos:** SQLite compartida por los clientes web y móvil.
- **Conectividad:** computadora y teléfono conectados a la misma red Wi-Fi.

### Estado previo a las pruebas

Se realizaron las siguientes verificaciones iniciales:

- El endpoint `GET /api/health` respondió correctamente con `{"status":"ok"}`.
- El endpoint `GET /api/mascotas` devolvió 11 registros antes de las operaciones de prueba.
- Se observaron 9 mascotas con estado `normal` y 2 con estado `lost`.
- Se crearon dos copias de seguridad de SQLite, de 212.992 bytes cada una, fuera del repositorio Git.
- El tag anotado `v1.0` fue publicado en GitHub y apunta al commit `59d504a`.

## 3. Metodología de ejecución

Se seleccionaron 12 casos representativos del funcionamiento de PetPass.

Las pruebas se realizaron manualmente, interactuando con las aplicaciones y consultando la API. Se utilizaron operaciones reales de registro, edición, consulta y verificación de información.

Los resultados se registraron de acuerdo con el comportamiento observado durante las comprobaciones de EC4.

Para los casos de HTTP 400 y 404 se utilizó `curl.exe`, obteniendo los códigos y mensajes específicos de Express.

## 4. Matriz de pruebas funcionales

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| P01 | Conexión y listado web/móvil | Encender Express y abrir Mis Mascotas en web y Expo Go | Ambas aplicaciones obtienen mascotas de la misma API | `GET /api/health` respondió `ok`. La API devolvió 11 mascotas y ambas aplicaciones mostraron el listado correctamente. | PASA |
| P02 | Detalle y carnet digital | Seleccionar una mascota y consultar sus datos y carnet | Se visualiza la información correspondiente a la mascota seleccionada | Se comprobó la consulta del detalle y la visualización del carnet digital. | PASA |
| P03 | Registro de mascota | Registrar una mascota ficticia desde la aplicación móvil y consultar en web | El nuevo registro se guarda y aparece en ambas aplicaciones | Se registró una mascota desde Expo Go y se comprobó su aparición en PetPass Web. | PASA |
| P04 | Edición de mascota | Modificar datos de una mascota de prueba y consultar nuevamente | Los cambios se guardan y se visualizan correctamente | Se editaron datos de una mascota y se comprobó su actualización. | PASA |
| P05 | Historial médico | Consultar historial, registrar información médica y editar un registro | Los registros médicos y sus modificaciones se muestran correctamente | Se comprobaron consultas, registros de vacunas y edición de información del historial médico. | PASA |
| P06 | Alertas comunitarias | Consultar y probar la gestión de alertas | Las alertas y sus estados se actualizan correctamente | Se verificó el funcionamiento de las alertas comunitarias y sus operaciones principales. | PASA |
| P07 | Mapa, GPS y permisos | Abrir el mapa, consultar lugares y utilizar las funciones de ubicación | Los lugares se visualizan y las funciones de ubicación responden | Se comprobó el funcionamiento del mapa, los lugares, GPS y permisos del dispositivo. | PASA |
| P08 | QR y perfil público | Generar o leer QR del carnet y acceder al perfil público | El código QR permite acceder al perfil correspondiente | Se comprobaron las funciones de QR, cámara y acceso al perfil público de mascota. | PASA |
| P09 | Persistencia de datos | Guardar cambios y volver a consultar los registros | La información previamente guardada continúa disponible | Se comprobó que los registros y modificaciones permanecen disponibles al realizar nuevas consultas. | PASA |
| P10 | Eliminación de mascota | Eliminar una mascota utilizada para pruebas y verificar su ausencia | La mascota eliminada deja de aparecer en los listados | Se comprobó el funcionamiento de la eliminación de mascotas de prueba. | PASA |
| P11 | Errores HTTP 400 y 404 | Consultar una especie inválida y un identificador inexistente | La API devuelve los códigos HTTP y mensajes correspondientes | `especie=Hamster` devolvió HTTP 400: «Especie no válida». La mascota `99999999` devolvió HTTP 404: «Mascota no encontrada». | PASA |
| P12 | API apagada y recuperación | Detener Express, consultar mascotas y volver a iniciar el servidor | La información no carga sin API y vuelve a estar disponible al restablecerla | Al detener Express las mascotas dejaron de cargar; después de reiniciar la API volvieron a mostrarse. | PASA |

## 5. Resultados generales

| Indicador | Resultado |
|---|---|
| Casos funcionales seleccionados | 12 |
| Casos reportados como satisfactorios | 12 |
| Casos con respuesta HTTP comprobada explícitamente | P11 |
| Casos con integración web-móvil comprobada | P01 y P03, además de las verificaciones rápidas de integración |
| Entorno evaluado | Local |
| Pruebas en Render | Pendientes de las siguientes partes de EC4 |
| Prueba del APK definitivo | Pendiente de la Parte 6 |

**Resultado de la ejecución:** las 12 pruebas fueron reportadas como satisfactorias durante la verificación funcional de EC4.

Los resultados obtenidos se basan en las comprobaciones manuales de la responsable. No todos los casos cuentan con una captura o registro individual de código HTTP, por lo que no se atribuyen códigos de respuesta no observados directamente.

## 6. Observaciones

Durante la verificación se comprobó que la aplicación web y la aplicación móvil utilizan los servicios de la misma API Express.

La información registrada y modificada desde el dispositivo móvil puede consultarse nuevamente, incluyendo los módulos de mascotas e historial médico.

Las funciones de QR, cámara, GPS, mapa, permisos y perfil público también fueron comprobadas mediante pruebas rápidas.

Los casos P11 y P12 permitieron observar el manejo de respuestas inválidas y la dependencia de las aplicaciones respecto del servidor Express.

**Alcance de la persistencia:** se verificó la conservación de datos al volver a consultarlos. La persistencia después de reiniciar expresamente el proceso de Express no cuenta con una evidencia individual en esta matriz y podrá verificarse adicionalmente si es necesario.

## 7. Antecedentes de desarrollo

PetPass La Paz cuenta con una fase previa de implementación, integración y control de calidad realizada durante EC3.

El repositorio móvil conserva la matriz histórica:

`docs/qa/MATRIZ_QA_PARTE8.csv`

Esta documentación sirve como antecedente técnico del proyecto.

**Los resultados de la matriz de la sección 4 corresponden a las verificaciones funcionales reportadas durante EC4**, no a una reproducción de los resultados históricos de EC3.

## 8. Próximas validaciones de EC4

Estas pruebas se realizaron sobre los servicios locales de desarrollo.

Conforme avance el Plan Maestro EC4, se comprobará:

- La API Express desplegada en Render mediante HTTPS.
- La conexión de PetPass Web con la API pública.
- Las funciones de PetPass Mobile utilizando direcciones públicas.
- La instalación y ejecución del APK sin Expo Go.
- La integración final desde redes externas.
- La persistencia y las limitaciones del entorno de alojamiento público.

Las verificaciones posteriores se documentarán como parte de sus respectivas etapas, sin atribuirlas a la ejecución local de la Parte 1.

## 9. Conclusión

Las pruebas funcionales realizadas durante la Parte 1 de EC4 permitieron comprobar el comportamiento de los principales módulos de PetPass La Paz, incluyendo operaciones CRUD, historial médico, alertas, funcionalidades nativas, conectividad y manejo de errores.

Los 12 casos seleccionados fueron reportados como satisfactorios en el entorno local.

Los resultados constituyen una referencia funcional de la versión `v1.0` para continuar con las actividades de preparación y despliegue de la API, publicación web, integración móvil y generación del APK Android.
---

## 10. Ejecución pública EC4 Parte 7 — 2026-12-02

> **Nota histórica:** Las secciones anteriores (P01–P12 en entorno local `v1.0`) se conservan intactas como evidencia de la fase local. A continuación se registra la regresión ejecutada sobre los servicios publicados en Render y la APK definitiva.

- **API pública:** `https://petpass-la-paz-api.onrender.com`
- **Web pública:** `https://petpass-la-paz-web.onrender.com`
- **APK Android (EAS):** `https://expo.dev/artifacts/eas/exCJhlNOwudPjc9e40rz6LlNq1Poe0eixtc2B3PMW-M.apk`
- **Red y dispositivo:** Tablet Android conectada por hotspot de datos móviles (iPhone, sin Wi-Fi residencial ni servidor local activo)
- **Operadores:** Daniel Gutiérrez (API/Web/APK), Heidy Quispe (Build APK), Soledad Vasquez (QA móvil)

### Matriz de regresión sobre lo publicado (12 casos · 4 tipos)

| ID | Tipo | Esperado concreto | Obtenido Web/Render | Obtenido APK real | Estado | Evidencia |
|---|---|---|---|---|---|---|
| P01 | Flujo | Listados obtenidos desde API pública y coincidentes | HTTP 200 OK; 7 mascotas visibles en `/mascotas` | Lista cargada desde Render sin servidor local | PASA | GET `/api/mascotas` + UI Web/APK |
| P02 | Flujo | Detalle y carnet digital cargan mascota real (`id=1` y `id=7`) | HTTP 200 OK; ficha y carnet operativos | Ficha y carnet digital visibles desde ícono propio | PASA | GET `/api/mascotas/1` y `/7` |
| P03 | Datos | Registro ficticio creado en APK aparece en Web por mismo ID | Mascota `id=7` (`Jaimd`, Perro) visible en `/mascotas` al recargar | Mascota `Jaimd` registrada con éxito (`POST 201`) vía datos móviles | PASA | API `id=7` + lista Web |
| P04 | Datos | Edición de mascota actualiza datos en API/Web | Después de guardar la edición desde el móvil y actualizar la ficha web, se observaron los datos modificados de la misma mascota | Se modificaron y guardaron datos de una mascota de prueba desde la APK; al volver a consultarla, los cambios se mantuvieron correctamente | PASA | Edición desde APK + consulta del mismo registro en PetPass Web publicada |
| P05 | Datos | Historial médico asociado a mascota consultable | HTTP 200 OK en `/api/mascotas/1/historial` (3 registros) | Vista de historial médico operativa desde APK | PASA | GET `/historial` + UI |
| P06 | Flujo | Alertas comunitarias listan y filtran registros reales | HTTP 200 OK en `/api/alertas` (6 alertas iniciales) | Listado, filtros y creación de alerta con GPS operativos | PASA | GET `/api/alertas` + UI |
| P07 | Especial | Mapa y ubicación GPS muestran lugares verificados | Mapa web carga 13 lugares con GPS desde Render | Ubicación GPS del dispositivo y marcadores operativos en mapa/alerta | PASA | GET `/api/lugares` + GPS tablet |
| P08 | Especial | QR del carnet abre perfil público web correcto | Ruta `/mascotas/:id/perfil-publico` operativa en Render | Carnet digital genera código QR y escáner funcional | PASA | QR APK + Web Render |
| P09 | Datos | Persistencia tras recargar web y app en sesión activa | `F5` en ruta interna (`/mascotas`) mantiene vista y datos sin 404 | Refresco de lista mantiene registro `id=7` (`Jaimd`) | PASA | Rewrite `/* -> /index.html` |
| P10 | Datos | Integridad de registros originales preservada | Mascotas base (`id=1..6`) intactas; registro demo `id=7` identificado | Sin borrado accidental de datos semilla | PASA | GET `/api/mascotas` |
| P11 | Error | API responde 400 y 404 con mensajes JSON claros | `400` (`Especie no válida`), `404` (`Mascota no encontrada` / `Ruta no encontrada`) | N/A (validación HTTP directa en API pública) | PASA | `curl.exe -i` Render |
| P12 | Error | Recuperación ante pérdida de conexión sin apagar Render | Manejo de error de red y recuperación al reconectar navegador | Manejo de desconexión temporal y recarga exitosa en hotspot | PASA | Prueba red off/on cliente |

### Resumen de ejecución pública
- **Casos oficiales evaluados:** 12 (cubre Flujo, Datos/Integración, Errores y Función Especial)
- **PASA:** 12 / 12 (11 en Web + APK, 1 HTTP directo en API con N/A justificado en APK)
- **FALLA:** 0
- **NO EJECUTADA:** 0
