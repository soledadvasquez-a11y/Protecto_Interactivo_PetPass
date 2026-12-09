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
---

# ECM — QA de producción y cierre final

## 1. Identificación

- Proyecto: PetPass La Paz.
- Entrega: ECM.
- Partes: 7.6 y 7.7.
- Responsable QA final: Soledad Vásquez.
- Fecha de ejecución: 09/12/2026.
- Versión del producto: 1.1.0.
- Entorno: producción HTTPS.

## 2. Versiones evaluadas

| Componente | SHA |
|---|---|
| Web/API | 8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f |
| APK Android | 20004e97b88f79c64c0d009b62a16882d5e6b28c |

API:
https://petpass-la-paz-api.onrender.com

Web:
https://petpass-la-paz-web.onrender.com

EAS Build:
ed2aa827-a97f-4f01-9c6f-5616110582e4

## 3. Criterios de evaluación

- PASA: resultado esperado observado.
- FALLA: resultado distinto del esperado.
- LIMITACIÓN: impedimento conocido y documentado.
- PENDIENTE: caso todavía no ejecutado.
- PARCIAL: solo se comprobó parte del caso.

El estado funcional reportado se distingue de
la disponibilidad de evidencias individuales.

## 4. Consolidación de QA histórico

| Bloque | Resultado reportado | Observación |
|---|---|---|
| Parte 4 | 94 comprobaciones locales | Conservar informe original |
| Parte 5 | 48/49 PASA | 1 limitación GPS local |
| GPS Parte 5 | PASA en HTTPS | Revalidación posterior |
| Parte 6 | 80/80 comprobaciones | Matriz original: 10 completas y 16 parciales al corte |
| I-02 | 6/6 PASA | Integración local |
| API producción | 6/6 PASA | Daniel |
| Web producción | 13/13 PASA | Heidy |
| Expo Go producción | 10/10 PASA | Heidy |

Las comprobaciones históricas no se suman como
casos independientes de la matriz final de 22 pruebas.

## 5. Validación de API por Daniel

- Render: LIVE.
- SHA desplegado: 8b6b69e.
- URL base: sin cambios.
- Auto-Deploy: OFF.
- Incidencias reportadas: ninguna.

| Caso | Resultado reportado |
|---|---|
| Health HTTP 200 | PASA |
| Mascotas sin token HTTP 401 | PASA |
| Login Demo y /me | PASA |
| Mascotas e historial | PASA |
| Perfil público y privacidad | PASA |
| Lugares y alertas | PASA |

Datos reportados al momento de la validación:

- 6 mascotas semilla.
- 3 registros de historial.
- 13 lugares.
- 6 alertas.

Los conteos representan el estado observado por
Daniel durante su validación y pueden variar debido
a recursos QA o recreación de la base de datos.

## 6. Dispositivos Android

| Dispositivo | Modelo | Android | Red | Instalación |
|---|---|---|---|---|
| A | Pendiente de documentar | Pendiente | Pendiente | Pendiente |
| B | Pendiente de documentar | Pendiente | Pendiente | Pendiente |

Fecha: 09/12/2026.

Versión APK: 1.1.0 / versionCode 2.

## 7. Matriz QA APK instalada

Resultados funcionales reportados por Soledad.

| ID | Entorno | Acción | Esperado | Obtenido reportado | Estado | Evidencia |
|---|---|---|---|---|---|---|
| A01 | APK A | Instalar y abrir | APK independiente | Funcionamiento confirmado | PASA | Por referenciar |
| A02 | APK A | Identidad visual | Nombre, logo y versión correctos | Validación reportada | PASA | Por referenciar |
| A03 | APK A | Login Demo | Sesión y tutor correctos | Login confirmado | PASA | Reporte de ejecución |
| A04 | APK A | Mascotas semilla | Consulta correcta | Validación reportada | PASA | Por referenciar |
| A05 | APK A | Crear y editar mascota | Cambios guardados | Funcionamiento confirmado | PASA | Por referenciar |
| A06 | APK A | Cámara y galería | Gestionar fotos y permisos | Validación reportada | PASA | Por referenciar |
| A07 | APK A | Carnet y PNG | Exportación legible | Validación reportada | PASA | Por referenciar |
| A08 | APK/Web | Escáner QR | Perfil correcto y rechazo de QR inválido | Validación reportada | PASA | Por referenciar |
| A09 | APK/Web | Privacidad | Respetar consentimiento | Validación reportada | PASA | Por referenciar |
| A10 | APK A | Contacto autorizado | Preparar acciones y GPS | Validación reportada | PASA | Por referenciar |
| A11 | APK/Web | Historial médico | Gestión y consulta compartida | Validación reportada | PASA | Por referenciar |
| A12 | APK/Web | Pérdida y resolución | Actualización de estado | Validación reportada | PASA | Por referenciar |
| A13 | APK A | Mapa y GPS | Ubicación, filtros y permisos | Validación reportada | PASA | Por referenciar |
| A14 | APK/Web | Cruce de datos | Crear en móvil y editar en web | Integración aprobada según reporte | PASA | Por referenciar |
| A15 | APK A | Sesión y logout | Persistencia y cierre correcto | Validación reportada | PASA | Por referenciar |
| A16 | APK A | Datos móviles | Acceso sin servidor local | Validación reportada | PASA | Por referenciar |
| A17 | APK B | Segundo Android | Instalar y consultar | Validación reportada | PASA | Datos del dispositivo pendientes |

### Resultado APK reportado

- PASA: 17.
- FALLA: 0.
- LIMITACIÓN: 0.
- PENDIENTE funcional reportado: 0.

Total reportado: 17/17.

## 8. Comprobación independiente de servicios públicos

| ID | Entorno | Acción | Esperado | Obtenido | Estado | Evidencia |
|---|---|---|---|---|---|---|
| S01 | API producción | GET /api/health | HTTP 200 | HTTP 200, status ok | PASA | Salida PowerShell |
| S02 | API producción | GET /api/mascotas sin token | HTTP 401 | HTTP 401 | PASA | Salida PowerShell |
| S03 | Web/otra red | Login, PDF y QR | Acceso y PDF correcto | Validación reportada | PASA | Por referenciar |
| S04 | Web HTTPS | GPS | Ubicación sin excepciones de seguridad | Validación reportada | PASA | Por referenciar |
| S05 | Web/API | Aislamiento entre cuentas QA | Recursos privados protegidos | Aprobación funcional reportada | PASA reportado | Detalle HTTP pendiente de documentar |

### Evidencia S01

Fecha: miércoles, 9 de diciembre de 2026.

Hora local: 09:52:32.

```text
HTTP 200
{"status":"ok"}
```

### Evidencia S02

Solicitud sin token de autenticación.

```text
GET /api/mascotas
HTTP 401
```

### Resultado servicios públicos reportado

- PASA reportado: 5.
- FALLA reportada: 0.
- LIMITACIÓN reportada: 0.
- PENDIENTE funcional reportado: 0.

Total reportado: 5/5.

Para considerar cerrado S05 se debe adjuntar el
detalle de la comprobación HTTP sobre recursos QA
propios o documentar expresamente su ausencia.

## 9. Resumen general

| Bloque | Casos | PASA reportado |
|---|---:|---:|
| APK Android | 17 | 17 |
| Servicios públicos | 5 | 5 |
| Total | 22 | 22 |

El resultado funcional reportado es de 22/22.
La revisión documental de las evidencias y los
datos de los dispositivos continúa pendiente.

## 10. Incidencias y limitaciones

No se reportaron fallos funcionales en la matriz
final presentada por Soledad.

Limitaciones conocidas del producto:

- Almacenamiento SQLite efímero en Render Free.
- Posible pérdida de datos y sesiones por reinicios.
- Arranque en frío del servicio.
- Recuperación por correo sin proveedor de envío.
- Sincronización por actualización o reconsulta.
- Advertencia de tamaño de bundle web.
- Auditoría móvil previa con 3 vulnerabilidades
  moderadas en dependencias transitivas de Expo.

No aplicar correcciones automáticas que alteren
las dependencias o el producto compilado durante
el cierre documental.

## 11. Evidencia y referencias

- [QA APK Soledad](https://github.com/heycamQC/petpass-movil/blob/main/docs/ecm/PARTE7_QA_APK_SOLEDAD.md).
- [Integración I-02](docs/ecm/INTEGRACION_I02.md).
- [Arquitectura ECM](docs/ecm/ARQUITECTURA_ECM.md).
- [Cierre final](docs/ecm/PARTE7_CIERRE_FINAL.md).

No publicar contraseñas, tokens, números personales,
ubicaciones privadas ni datos de terceros.

El cierre definitivo requiere revisión de evidencias,
aprobación del equipo y verificación de tags.
