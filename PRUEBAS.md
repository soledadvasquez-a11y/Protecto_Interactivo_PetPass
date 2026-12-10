# ECM — QA de producción y cierre final

## 1. Identificación

| Campo | Valor |
|---|---|
| Proyecto | PetPass La Paz |
| Asignatura | Taller de Proyectos Interactivos (IMU-324) |
| Etapa | ECM |
| Partes | 7.6 y 7.7 |
| Responsable de QA final | Soledad Vásquez |
| Fecha | 09/12/2026 |
| Versión | v1.1.0 |
| Modalidad | Pruebas funcionales manuales y comprobaciones HTTP |
| Entorno | Producción HTTPS |

## 2. Versiones evaluadas

| Componente | SHA |
|---|---|
| Web/API | 8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f |
| APK Android | 20004e97b88f79c64c0d009b62a16882d5e6b28c |

- Web: https://petpass-la-paz-web.onrender.com
- API: https://petpass-la-paz-api.onrender.com
- Health: https://petpass-la-paz-api.onrender.com/api/health
- APK: [Descargar v1.1.0](https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk).
- EAS Build: ed2aa827-a97f-4f01-9c6f-5616110582e4.
- versionCode: 2.
- Expo SDK: 58.

## 3. Metodología y criterios

Las verificaciones se realizaron utilizando
PetPass Web, la API pública y la APK Android
instalada en dispositivos físicos.

La APK no depende de Expo Go, Metro ni un
servidor local durante estas comprobaciones.

Se utilizaron recursos ficticios de prueba
y se comprobaron funciones de lectura, escritura,
integración y autorización.

Estados:

- PASA: resultado esperado observado o reportado.
- FALLA: comportamiento diferente del esperado.
- PARCIAL: comprobación de alcance incompleto.
- LIMITACIÓN: impedimento conocido y documentado.
- PENDIENTE: caso todavía no ejecutado.

Se distingue entre resultados reportados,
evidencia textual directa y capturas disponibles.

No se atribuyen respuestas HTTP que no fueron
observadas durante la ejecución correspondiente.

## 4. Consolidación de QA histórico

| Bloque | Resultado reportado | Entorno y observación |
|---|---|---|
| Parte 4 | 94 comprobaciones satisfactorias | Local |
| Parte 5 | 48/49 PASA | Una limitación GPS local |
| GPS Parte 5 | PASA | Revalidación HTTPS posterior |
| Parte 6 | 80 comprobaciones satisfactorias | Matriz de 26 casos: 10 completos y 16 parciales al corte |
| I-02 | 6/6 | Local, Heidy |
| API producción | 6/6 | Daniel |
| Web producción | 13/13 | Heidy |
| Expo Go producción | 10/10 | Heidy; no sustituye QA APK |

Los resultados anteriores corresponden a etapas
diferentes y no se suman como casos independientes
de la matriz final de 22 pruebas.

## 5. Validación API de producción — Daniel

- Plataforma: Render.
- Estado reportado: LIVE.
- SHA desplegado: 8b6b69e.
- Auto-Deploy reportado: OFF.
- Incidencias reportadas: ninguna.

| Caso | Resultado reportado |
|---|---|
| Health HTTP 200 | PASA |
| Mascotas sin token HTTP 401 | PASA |
| Login Demo y /me | PASA |
| Mascotas e historial | PASA |
| Perfil público y privacidad | PASA |
| Lugares y alertas | PASA |

Datos observados durante la validación:

- 6 mascotas semilla.
- 3 registros médicos dentro del alcance de la consulta.
- 13 lugares.
- 6 alertas.

Estos conteos corresponden al momento de ejecución
y pueden cambiar debido a operaciones QA o a la
recreación de la base de datos.

No se interpretan los tres registros médicos como
un conteo global confirmado.

## 6. Dispositivos Android

| Dato | Dispositivo A | Dispositivo B |
|---|---|---|
| Ejecutor | Soledad Vásquez | Soledad Viscarra |
| Marca y modelo | Samsung Galaxy A56 5G | HONOR BRP-NX3 |
| Código de modelo | SM-A566E/DS | BRP-NX3 |
| Sistema operativo | Android 16 | Android 16 |
| Interfaz | One UI 8.5 | MagicOS 10.0 |
| Parche de seguridad | 05/09/2026 | 01/11/2026 |
| Fecha de QA | 09/12/2026 | 09/12/2026 |
| Hora de QA | No registrada | No registrada |
| Red | Wi-Fi y datos móviles | Wi-Fi |
| Instalación | Nueva | Nueva |
| Versión APK | 1.1.0 | 1.1.0 |
| versionCode según EAS | 2 | 2 |
| Evidencia técnica | Capturas del sistema compartidas | Capturas del sistema compartidas |
| Resultado funcional reportado | PASA | PASA |

La validación se realizó en dos dispositivos
Android físicos.

Se reportó funcionamiento mediante datos móviles
en el dispositivo A y mediante Wi-Fi en B.

La información técnica de ambos equipos fue
respaldada mediante capturas de Ajustes.

La ejecución complementaria A17 se registró
mediante las subcomprobaciones B1-B7.

No se incluyen IMEI, números de serie ni otros
identificadores privados de los dispositivos.

## 7. Matriz QA APK instalada

Fecha de ejecución: 09/12/2026.

Los resultados A01-A16 conservan el reporte
funcional inicial de Soledad Vásquez.

A17 incorpora la validación complementaria
en el dispositivo HONOR.

| ID | Entorno | Acción | Esperado | Obtenido reportado | Estado | Evidencia |
|---|---|---|---|---|---|---|
| A01 | APK A | Instalar y abrir | APK independiente | Aplicación instalada y operativa | PASA | E01 |
| A02 | APK A | Identidad visual | Nombre, logo y versión correctos | Validación satisfactoria reportada | PASA | E01 |
| A03 | APK A | Login Demo | Sesión y tutor correctos | Login confirmado | PASA | E01 |
| A04 | APK A | Mascotas | Consulta de recursos propios | Consulta satisfactoria reportada | PASA | E01 |
| A05 | APK A | Crear y editar mascota | Cambios guardados | Registro y edición reportados como correctos | PASA | E01 |
| A06 | APK A | Cámara y galería | Gestionar fotos y permisos | Validación satisfactoria reportada | PASA | E01 |
| A07 | APK A | Carnet y PNG | Exportación legible | Validación satisfactoria reportada | PASA | E01 |
| A08 | APK/Web | Escáner QR | Perfil correcto y manejo de QR inválido | Flujo QR reportado como satisfactorio; sin detalle individual del rechazo | PASA | E01 |
| A09 | APK/Web | Privacidad | Respetar consentimiento | Validación satisfactoria reportada | PASA | E01 |
| A10 | APK A | Contacto autorizado | Preparar acciones y GPS | Validación funcional reportada, sin acreditar comunicaciones reales | PASA | E01 |
| A11 | APK/Web | Historial médico | Gestión y consulta compartida | Funcionamiento reportado | PASA | E01 |
| A12 | APK/Web | Pérdida y resolución | Actualización de estado | Validación satisfactoria reportada | PASA | E01 |
| A13 | APK A | Mapa y GPS | Ubicación, filtros y permisos | Validación satisfactoria reportada | PASA | E01 |
| A14 | APK/Web | Cruce de datos | Crear en móvil y editar en web | Integración aprobada según reporte | PASA | E01 |
| A15 | APK A | Sesión y logout | Persistencia y cierre correcto | Validación satisfactoria reportada | PASA | E01 |
| A16 | APK A | Datos móviles | Acceso sin servidor local | Funcionamiento con datos móviles reportado | PASA | E01 |
| A17 | APK B | Segundo Android, B1-B7 | APK independiente y funciones básicas correctas | Siete subcomprobaciones satisfactorias reportadas | PASA | E02 y E03 |

### A17 — Validación del segundo Android

Dispositivo: HONOR BRP-NX3.

Android: 16.

Ejecutor: Soledad Viscarra.

Fecha: 09/12/2026.

Conexión: Wi-Fi.

Instalación nueva de APK v1.1.0.

| Subcaso | Comprobación | Resultado reportado |
|---|---|---|
| B1 | Instalación de APK oficial y versión 1.1.0 | PASA |
| B2 | Apertura sin Expo Go, Metro ni servidor local | PASA |
| B3 | Inicio de sesión y conexión de red | PASA |
| B4 | Consulta de mascotas e historial médico | PASA |
| B5 | Carnet y QR que abre perfil HTTPS correcto | PASA |
| B6 | Mapa, GPS, alertas, persistencia y cierre de sesión | PASA |
| B7 | Sincronización entre web y segundo Android | PASA |

Durante la comprobación complementaria se registró
una cuenta y una mascota, se utilizó el flujo
de reporte de pérdida, se accedió a WhatsApp y
se comprobaron carnet, QR e historial médico.

El resultado fue comunicado por Soledad Vásquez.

Las siete subcomprobaciones pertenecen a A17 y
no incrementan el total de casos de la matriz.

### Resultado APK

| Estado | Casos |
|---|---:|
| PASA reportado | 17 |
| FALLA | 0 |
| PARCIAL | 0 |
| LIMITACIÓN | 0 |
| PENDIENTE | 0 |
| Total | 17 |

Resultado funcional reportado: 17/17.

## 8. Comprobaciones de servicios públicos

| ID | Entorno | Acción | Esperado | Obtenido | Estado | Evidencia |
|---|---|---|---|---|---|---|
| S01 | API producción | GET /api/health | HTTP 200 | HTTP 200, status ok | PASA | E04 |
| S02 | API producción | GET /api/mascotas sin token | HTTP 401 | HTTP 401 | PASA | E05 |
| S03 | Web/otra red | Login, PDF y QR | Acceso, exportación y QR público | Validación funcional reportada | PASA | E06 |
| S04 | Web HTTPS | GPS | Ubicación con permiso normal | Validación funcional reportada | PASA | E07 |
| S05 | Web/API HTTPS | Aislamiento y propiedad | Recursos privados protegidos y edición restringida | Lectura, PUT propio 200 / ajeno 404, integridad y limpieza correctos | PASA | E08, E09 y E10 |

### S01 — Evidencia de disponibilidad

Fecha: 09/12/2026.
Hora local: 09:52:32.

```text
HTTP 200
{"status":"ok"}
```

Revalidación:

Fecha: 09/12/2026.
Hora local: 22:30:24.

```text
status : ok
```

Fuente: salida de Windows PowerShell.

### S02 — Evidencia de protección sin sesión

```text
GET /api/mascotas
HTTP 401
```

Resultado: PASA.

La solicitud se realizó sin token de autenticación.

### S03 y S04

Los resultados se conservan como satisfactorios
según el reporte funcional de Soledad.

No se atribuyen códigos HTTP adicionales ni
archivos individuales que no se hayan incorporado.

### S05 — Aislamiento y propiedad de recursos

Fecha: 09/12/2026.

Responsable: Soledad Vásquez.

Entorno: API pública HTTPS.

Herramienta: Windows PowerShell.

Se utilizaron dos sesiones autenticadas distintas.

La mascota temporal QA-A-Coco fue registrada
desde el HONOR y se identificó como propiedad
de la sesión B en PowerShell.

El nombre del recurso y su ID corresponden
exclusivamente a datos ficticios de QA.

| Recurso | ID interno |
|---|---|
| Mascota QA-A-Coco | 9 |
| Alerta de adopción QA | 9 |

Los identificadores de mascota y alerta
corresponden a recursos independientes.

### Validación visual previa

| Comprobación | Resultado reportado |
|---|---|
| Inicio de sesión de segunda cuenta | PASA |
| Mascota privada ausente del listado ajeno | PASA |
| Alerta comunitaria visible | PASA |
| Ausencia de controles de edición ajenos | PASA |
| Propietario conserva recursos y permisos | PASA |

### Resultados HTTP observados

| Comprobación | Esperado | Obtenido | Estado |
|---|---|---|---|
| Sesiones independientes | OK | OK | PASA |
| Listado ajeno contiene mascota QA | False | False | PASA |
| Consulta propia | HTTP 200 | HTTP 200 | PASA |
| Consulta ajena | HTTP 404 | HTTP 404 | PASA |
| Alerta comunitaria visible | True | True | PASA |
| Propietario puede editar | True | True | PASA |
| Otra cuenta puede editar | False | False | PASA |

Registro textual consolidado:

```text
Dos sesiones independientes: OK

Propietario de QA-A-Coco: Cuenta B
ID mascota QA: 9

S05 listado ajeno contiene mascota QA: False
S05 consulta propia: 200
S05 consulta ajena: 404

ID de la alerta QA: 9
Alerta QA propia identificada: OK

S05 alerta comunitaria visible: True
S05 propietario puede editar: True
S05 otra cuenta puede editar: False
```

### Cierre de sesiones temporales

Fecha: 09/12/2026.
Hora local: 23:52:06.

```text
Sesiones QA cerradas
```

Se ejecutaron las dos solicitudes de logout
sin errores visibles en la salida compartida.

Las variables de autenticación fueron retiradas
de la sesión de PowerShell.

### Alcance y observaciones de la ejecución original (09/12)

Durante la preparación se observaron respuestas
HTTP 401 al intentar autenticar una cuenta anterior.

Se continuó con una nueva cuenta de QA y se
confirmaron dos sesiones independientes válidas.

La consulta de alerta realizada inicialmente sin
ID no constituye evidencia de autorización.
Se descartó y se utilizó la consulta posterior
al recurso QA identificado correctamente.

Las pruebas ejecutadas confirman:

- Aislamiento del listado de mascotas.
- Acceso permitido al propietario.
- Consulta privada ajena rechazada mediante HTTP 404.
- Visibilidad de la alerta comunitaria.
- Diferenciación del permiso canEdit.

No se ejecutó un PUT ajeno para comprobar
el rechazo de escritura en el servidor.

No se afirma haber validado esa operación.

Tampoco se confirma que las dos sesiones finales
pertenecieran exclusivamente a cuentas dedicadas
a QA; debe aclararse si se reutilizó Demo.

Resultado de las comprobaciones ejecutadas:
SATISFACTORIO.

Estado del caso en la ejecución original:
PARCIAL de alcance, sin fallo de aislamiento observado.

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

### S05 — Validación complementaria de cierre (10/12/2026)

Responsable: Heidy. Entorno: API pública HTTPS, Windows PowerShell. Ejecución `3ebc6bad8f54`; dos cuentas nuevas `@example.test`, ninguna Demo; recursos ficticios con marcador único. No se modificó el código ni se desplegó nuevamente. Las diez comprobaciones son subcasos de S05, no diez casos adicionales de la matriz.

| ID | Comprobación | Resultado | Estado |
|---|---|---|---|
| S05.01 | Cuentas independientes | IDs 2 y 3 | PASA |
| S05.02 | Recursos temporales | Mascota y alerta ID 7, tablas distintas | PASA |
| S05.03 | Lectura privada | Visible A true, B false; GET 200 / 404 | PASA |
| S05.04 | Permisos de alerta pública | canEdit A true, B false | PASA |
| S05.05 | PUT mascota propia | HTTP 200 y nombre actualizado | PASA |
| S05.06 | PUT mascota ajena | HTTP 404 y recurso intacto | PASA |
| S05.07 | PUT alerta propia | HTTP 200 y descripción actualizada | PASA |
| S05.08 | PUT alerta ajena | HTTP 404 y recurso intacto | PASA |
| S05.09 | Integridad | Comparación JSON antes/después true para ambos | PASA |
| S05.10 | Limpieza y cierre | DELETE 204, GET posterior 404; logout 204, GET me 401 en ambas | PASA |

Registro de consola (E10, salida final aportada por la ejecutora; sin credenciales):

```text
Recursos anteriores no disponibles : PASA
Nueva ejecucion QA: 3ebc6bad8f54
Inicio: 10/12/2026 02:43:24
S05.01 Cuentas independientes : PASA
Cuenta A: ID 2
Cuenta B: ID 3
S05.02 Recursos creados : PASA
Mascota QA: ID 7
Alerta QA: ID 7
Visible A: True
Visible B: False
GET propietario: HTTP 200
GET ajeno: HTTP 404
S05.03 Aislamiento lectura : PASA
canEdit propietario: True
canEdit ajeno: False
S05.04 Permisos alerta : PASA
PUT mascota propietario: HTTP 200
S05.05 PUT mascota propietario : PASA
PUT mascota ajena: HTTP 404
Mascota sin cambios: True
S05.06 PUT mascota ajena : PASA
PUT alerta propietario: HTTP 200
S05.07 PUT alerta propietario : PASA
PUT alerta ajena: HTTP 404
Alerta sin cambios: True
S05.08 PUT alerta ajena : PASA
S05.09 Integridad de recursos : PASA
Identidad alerta para limpieza : PASA
DELETE alerta: HTTP 204
GET alerta eliminada: HTTP 404
Limpieza alerta : PASA
Identidad mascota para limpieza : PASA
DELETE mascota: HTTP 204
GET mascota eliminada: HTTP 404
Limpieza mascota : PASA
Logout: HTTP 204
Sesion cerrada: HTTP 401
Cierre de sesion : PASA
Logout: HTTP 204
Sesion cerrada: HTTP 401
Cierre de sesion : PASA
S05.10 Limpieza y sesiones : PASA
Fin: 10/12/2026 02:43:31
S05 COMPLETO: 10/10
```

Las cuentas ficticias pueden permanecer registradas; no existe endpoint de eliminación de cuenta. Los recursos de esta ejecución fueron eliminados y las sesiones invalidadas.

En una primera ejecución complementaria, las sesiones A/B devolvieron 401 antes de su expiración prevista; el nuevo login A también devolvió 401. El perfil público por UUID anterior devolvió 404 y la alerta marcada QA desapareció del listado. Los nuevos IDs de usuario fueron 2 y 3 frente a 4 y 5 anteriores. Es evidencia de pérdida de disponibilidad de esos datos, compatible con reinicialización de SQLite efímera en Render; la causa exacta no está confirmada mediante logs. No se reutilizaron identificadores anteriores para operar. El segundo intento se ejecutó de forma continua y pasó. La incidencia de persistencia permanece como limitación, no se oculta ni se cuenta como caso adicional de la matriz de 22.

### Resultado de servicios públicos

| Estado | Casos |
|---|---:|
| PASA | 5 |
| FALLA | 0 |
| PARCIAL | 0 |
| LIMITACIÓN | 0 |
| PENDIENTE | 0 |
| Total | 5 |

## 9. Resumen general

| Bloque | Total | PASA | FALLA | PARCIAL | LIMITACIÓN | PENDIENTE |
|---|---:|---:|---:|---:|---:|---:|
| APK Android | 17 | 17 | 0 | 0 | 0 | 0 |
| Servicios públicos | 5 | 5 | 0 | 0 | 0 | 0 |
| Total | 22 | 22 | 0 | 0 | 0 | 0 |

La APK presenta 17/17 resultados satisfactorios
reportados.

A17 fue ejecutada en el segundo dispositivo
y las siete subcomprobaciones fueron reportadas
como PASA.

S05 cuenta con evidencia textual de aislamiento
de lectura y propiedad declarada de alertas.

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

No se reportaron fallos funcionales en la matriz
final de las comprobaciones evaluadas.

## 10. Incidencias y limitaciones

### Observaciones de QA

- Incidencia inicial de autenticación HTTP 401.
- Continuación de S05 con una nueva cuenta QA.
- Consulta inicial de alerta sin ID descartada.
- Consulta correcta posterior con ID confirmado.
- Escritura HTTP ajena no ejecutada en el reporte inicial; validada el 10/12 mediante E10.
- Incidencia de persistencia en la primera ejecución complementaria (detalle en sección 8).
- Respaldos históricos individuales incompletos.

Estas observaciones se distinguen de las
limitaciones permanentes del producto.

### Limitaciones del producto

- SQLite efímera en Render Free.
- Posible pérdida de datos, sesiones y UUID.
- Arranques en frío.
- Recuperación por correo sin proveedor.
- Sincronización mediante reconsulta.
- Advertencia de bundle web superior a 500 kB.
- Tres vulnerabilidades moderadas reportadas
  en dependencias transitivas de Expo.
- HTTP local permitido para desarrollo;
  producción mediante HTTPS.

Referencias de auditoría:

- GHSA-g3hv-75wg-m249.
- GHSA-c859-jr93-m5j4.

No aplicar correcciones automáticas que alteren
las dependencias ni el producto compilado.

## 11. Índice de evidencias

| Ref. | Casos | Fuente disponible | Fecha / responsable | Alcance |
|---|---|---|---|---|
| E01 | A01-A16 | Reporte funcional inicial | 09/12/2026, Soledad Vásquez | Evidencia individual histórica no conservada en esta matriz |
| E02 | A17 | Capturas del sistema Samsung y HONOR compartidas | 09/12/2026 | Identificación técnica de dispositivos |
| E03 | A17, B1-B7 | Registro escrito de resultados | 09/12/2026, Soledad Viscarra; consolidado por Soledad Vásquez | Siete subcomprobaciones satisfactorias reportadas |
| E04 | S01 | Registro PowerShell incluido en sección 8 | 09/12/2026, Soledad Vásquez | HTTP 200 y revalidación health |
| E05 | S02 | Registro PowerShell incluido en sección 8 | 09/12/2026, Soledad Vásquez | HTTP 401 sin token |
| E06 | S03 | Reporte funcional | 09/12/2026, Soledad Vásquez | Login, PDF y QR; respaldo individual no incorporado |
| E07 | S04 | Reporte funcional | 09/12/2026, Soledad Vásquez | GPS HTTPS; respaldo individual no incorporado |
| E08 | S05 | Resultados PowerShell transcritos en sección 8 | 09/12/2026, Soledad Vásquez | Aislamiento y permisos |
| E09 | S05 | Registro de cierre de sesiones | 09/12/2026, 23:52:06 | Logout sin errores visibles |
| E10 | S05.01-S05.10 | Salida PowerShell transcrita en sección 8 | 10/12/2026, Heidy | Autorización de lectura y escritura, integridad y limpieza |

Las referencias E01-E10 identifican fuentes
documentales, no nombres de archivos inexistentes.

Las capturas que se adjunten posteriormente deben
ocultar IMEI, números de serie, credenciales,
tokens, teléfonos y ubicaciones privadas.

### Documentos relacionados

- [QA APK Soledad](https://github.com/heycamQC/petpass-movil/blob/main/docs/ecm/PARTE7_QA_APK_SOLEDAD.md).
- [Integración I-02](docs/ecm/INTEGRACION_I02.md).
- [Arquitectura ECM](docs/ecm/ARQUITECTURA_ECM.md).
- [Cierre final ECM](docs/ecm/PARTE7_CIERRE_FINAL.md).

## 12. Estado de aceptación

El producto ECM está publicado y versionado. Los PR de Soledad #97 y #98 (web/API) y #26 y #27 (Android) están integrados; las comparaciones Git contra los commits de producto confirmaron únicamente cambios documentales. El QA final consolidado registra 22 PASA, 0 FALLA y 0 PARCIAL en la matriz final (17/17 APK reportadas y 5/5 servicios públicos).

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

Las dos Releases v1.1.0 fueron publicadas según confirmación de la responsable del cierre el 10/12/2026. Los tags se verificaron mediante Git remoto. La apertura de las Releases y la descarga del adjunto APK quedan como comprobación final por el equipo; no se acredita aquí una descarga independiente.

El cierre técnico documental queda listo para aceptación del equipo después de integrar este último ajuste y comprobar los enlaces. El PDF de las diapositivas, el ensayo y la defensa pertenecen al Hito 5; no constituyen una nueva fase de desarrollo ECM.

No se requiere modificar código, desplegar Render ni recompilar la APK. La incidencia de persistencia observada el 10/12 permanece documentada en PRUEBAS.md; no se garantiza persistencia durable.

- [Release Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/releases/tag/v1.1.0)
- [Release Android](https://github.com/heycamQC/petpass-movil/releases/tag/v1.1.0)

---

# Archivo histórico de pruebas — EC4

Los resultados siguientes corresponden a las
verificaciones anteriores de EC4 y se conservan
como evidencia histórica.

No sustituyen la matriz ECM ni sus versiones
evaluadas.

Los casos P01-P12 de EC4 no se suman a los
22 casos de QA final ECM.

---

## Antecedente histórico — Pruebas funcionales EC4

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
