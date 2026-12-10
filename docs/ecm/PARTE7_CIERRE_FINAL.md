# PETPASS LA PAZ — ECM

# Parte 7.6 y 7.7 — QA y cierre final

## 1. Información general

| Campo | Información |
|---|---|
| Proyecto | PetPass La Paz |
| Asignatura | IMU-324 |
| Etapa | ECM |
| Versión | 1.1.0 |
| Responsable de QA y cierre | Soledad Vásquez |
| Fecha de QA | 09/12/2026 |
| Revisión y aceptación | Heidy / equipo |
| Estado | Producto versionado; ajuste documental final listo para integración y aceptación |
| Actualización | 10/12/2026 |

ECM corresponde a la etapa interna de mejoras
posteriores a EC4, orientada al fortalecimiento
del producto académico del Hito 5.

## 2. Objetivo

Validar la aplicación Android instalada y los
servicios públicos de PetPass ECM.

Consolidar las comprobaciones realizadas por el
equipo, registrar los resultados y limitaciones,
y preparar el cierre documental y versionado
de ambos repositorios.

El cierre no modifica el producto desplegado
ni el artefacto Android compilado.

## 3. Referencias finales

| Componente | Commit evaluado |
|---|---|
| Web/API | 8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f |
| Android | 20004e97b88f79c64c0d009b62a16882d5e6b28c |

### Referencias de integración y documentación

| Referencia | Web/API | Android |
|---|---|---|
| Integración I-02 local | efd6c78 | 1a2aad6 |
| PR integración | #96 | #24 |
| Preparación APK | No aplica | #25 |
| Commit documental inicial | 3425d8857b7cf3701cbdce5d40b9714918aa24d5 | a1c44260f5839d37e4d4148075ca054b2fcc98fa |
| PR documental inicial | #97 | #26 |
| Main de partida | 0bd1a8216abefcd755a0fece1122f9121d9e6249 | da2c9f4c99ce67c7e76c7bc415d539c9ecdd08ce |

Los PR documentales iniciales se encuentran
integrados según la revisión del equipo.

Los commits posteriores al producto corresponden
a documentación y no sustituyen los SHA evaluados.

## 4. Recuperación e integración final

### 4.1. Integración Web/API

La integración ECM incluyó la recuperación
del revert web para preservar funcionalidades
previamente desarrolladas.

Referencias:

- Reaplicación del revert: 2d56fc6.
- Referencia de rama release: a50d78d.
- Pull Request de integración: #96.
- Árbol común:
  935d40ef53c71fa85ccfa616504a693a94573705.
- Producto publicado:
  8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f.

La igualdad de árboles se comprobó durante
la integración reportada por el equipo.

### 4.2. Integración Android

- PR de integración: #24.
- PR de preparación APK: #25.
- Árbol común:
  bb7a86c98a8f8a63589388a950a8ba967096ee36.
- Producto compilado:
  20004e97b88f79c64c0d009b62a16882d5e6b28c.

La verificación documental posterior debe
demostrar que el producto evaluado no fue
alterado por las correcciones de cierre.

## 5. Despliegue API

- Plataforma: Render.
- Estado reportado por Daniel: LIVE.
- Commit desplegado: 8b6b69e.
- Auto-Deploy reportado: OFF.
- Incidencias reportadas durante el despliegue: ninguna.

URL base:

https://petpass-la-paz-api.onrender.com

Health:

https://petpass-la-paz-api.onrender.com/api/health

Referencia del despliegue:

https://dashboard.render.com/web/srv-dc70lkd9el5s739t0vmg/deploys/dep-dcbjqirrijhs73frlt10

El dashboard puede requerir permisos de acceso.

Durante el QA final se obtuvo HTTP 200 en
health y HTTP 401 en recursos privados sin token.

Revalidación health:

09/12/2026, 22:30:24, status ok.

## 6. Despliegue web

URL pública:

https://petpass-la-paz-web.onrender.com

El frontend React + Vite consume la API
de producción mediante HTTPS.

QA previo de Heidy: 13/13 PASA reportadas.

Mantener Auto-Deploy en OFF durante las
correcciones documentales.

No se requiere un nuevo despliegue.

## 7. Compilación Android

| Campo | Valor |
|---|---|
| Proyecto Expo | @heycam/petpass-movil |
| Versión | 1.1.0 |
| versionCode | 2 |
| Expo SDK | 58 |
| Perfil | preview |
| Distribución | internal |
| Package | com.petpasslapaz.movil |
| Formato | APK |
| Estado EAS reportado | finished |
| Build ID | ed2aa827-a97f-4f01-9c6f-5616110582e4 |
| Firma | Remota existente |
| Fingerprint | d738e4ba52a0572045191ebc4b90f256d675fb5b |

- [Descargar APK oficial](https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk).
- [Consultar EAS Build](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/ed2aa827-a97f-4f01-9c6f-5616110582e4).

La APK funciona como aplicación independiente,
sin requerir Expo Go, Metro ni backend local.

El artefacto evaluado se conserva sin recompilar.

## 8. Resultados QA consolidados

### 8.1. Validaciones anteriores

| Bloque | Responsable | Resultado reportado |
|---|---|---|
| Parte 4 | Equipo | 94 comprobaciones satisfactorias |
| Parte 5 | Soledad / Heidy | 48/49; GPS revalidado en HTTPS |
| Parte 6 | Heidy | 80 comprobaciones satisfactorias; 10 casos completos y 16 parciales al corte |
| Integración I-02 | Heidy | 6/6 |
| API producción | Daniel | 6/6 |
| Web producción | Heidy | 13/13 |
| Expo Go producción | Heidy | 10/10 |

Estos resultados corresponden a bloques de
validación distintos.

No se suman como casos independientes del
QA final de 22 pruebas.

### 8.2. QA final consolidado (Soledad y complemento de Heidy)

| Bloque | Total | PASA | FALLA | PARCIAL | LIMITACIÓN | PENDIENTE |
|---|---:|---:|---:|---:|---:|---:|
| APK instalada | 17 | 17 | 0 | 0 | 0 | 0 |
| Servicios públicos | 5 | 5 | 0 | 0 | 0 | 0 |
| Total | 22 | 22 | 0 | 0 | 0 | 0 |

A17: PASA reportado.

Se completaron las siete subcomprobaciones
del segundo Android.

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

### 8.3. Aislamiento HTTP S05 — ejecución original de Soledad (09/12)

| Comprobación | Resultado observado |
|---|---|
| Dos sesiones independientes | OK |
| Listado ajeno contiene mascota QA | False |
| Consulta propia | HTTP 200 |
| Consulta ajena | HTTP 404 |
| Alerta comunitaria visible | True |
| Propietario puede editar | True |
| Otra cuenta puede editar | False |

Recurso temporal de prueba: QA-A-Coco.

La consulta privada ajena fue rechazada
y la alerta comunitaria permaneció visible.

En esta ejecución original no se ejecutó una modificación HTTP mediante
PUT desde la cuenta ajena.

Por tanto, en el reporte original el rechazo de escritura HTTP no se consideraba comprobado.

En el reporte original quedó sin confirmar si ambas sesiones correspondieron
exclusivamente a cuentas dedicadas a QA o si
se reutilizó una cuenta Demo.

Cierre de sesiones temporales:

09/12/2026, 23:52:06.

El detalle de las comprobaciones se encuentra
en la matriz oficial PRUEBAS.md.

### 8.4. Validación complementaria de S05 (10/12)

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

En una primera ejecución complementaria, las sesiones A/B devolvieron 401 antes de su expiración prevista; el nuevo login A también devolvió 401. El perfil público por UUID anterior devolvió 404 y la alerta marcada QA desapareció del listado. Los nuevos IDs de usuario fueron 2 y 3 frente a 4 y 5 anteriores. Es evidencia de pérdida de disponibilidad de esos datos, compatible con reinicialización de SQLite efímera en Render; la causa exacta no está confirmada mediante logs. No se reutilizaron identificadores anteriores para operar. El segundo intento se ejecutó de forma continua y pasó. La incidencia de persistencia permanece como limitación, no se oculta ni se cuenta como caso adicional de la matriz de 22.

Ver subcasos S05.01–S05.10 y registro de consola E10 en [PRUEBAS.md](../../PRUEBAS.md).

## 9. Evidencias y dispositivos

| Dato | Dispositivo A | Dispositivo B |
|---|---|---|
| Ejecutor | Soledad Vásquez | Soledad Viscarra |
| Modelo | Samsung Galaxy A56 5G | HONOR BRP-NX3 |
| Código | SM-A566E/DS | BRP-NX3 |
| Android | 16 | 16 |
| Interfaz | One UI 8.5 | MagicOS 10.0 |
| Parche de seguridad | 05/09/2026 | 01/11/2026 |
| Fecha QA | 09/12/2026 | 09/12/2026 |
| Red | Wi-Fi y datos móviles | Wi-Fi |
| Instalación | Nueva | Nueva |
| APK | 1.1.0 | 1.1.0 |
| Resultado reportado | PASA | PASA |

La validación complementaria de B incluye
B1-B7, reportadas como satisfactorias.

El requisito de datos móviles se reportó
cubierto mediante el dispositivo A.

El índice de evidencias E01-E09 se encuentra
en PRUEBAS.md.

Se conservan los registros textuales de
PowerShell y los reportes funcionales.

Las capturas técnicas de dispositivos fueron
compartidas durante la preparación documental,
pero no se afirma que estén incorporadas al
repositorio hasta verificar sus rutas reales.

Los respaldos individuales históricos no
conservados se identifican expresamente.

No publicar credenciales, tokens, IMEI, números
de serie, teléfonos ni coordenadas privadas.

## 10. Participación ECM y trazabilidad

### Soledad Vásquez

Aportes históricos del semestre:

- Onboarding, Login, Home y Registro Tutor.
- Historial médico y API de alertas.
- Integración HomePage/DigitalCardPage.
- Persistencia e integridad referencial SQLite.
- Navegación móvil, mascotas, carnet y mapa.
- Preparación del backend para Render.
- Integración móvil con servicios públicos.
- QA APK EC4.

Aportes ECM:

- Parte 2: autenticación web, PR #88, #89 y #90.
- Parte 4: recursos backend, PR #92.
- Parte 5: mejoras web, PR #94.
- Parte 7: QA de APK y servicios públicos.
- Cierre documental web, PR #97.
- Cierre documental móvil, PR #26.
- Correcciones finales y consolidación de A17 y S05.

### Heidy Quispe

Aportes históricos del semestre:

- Módulos de mascotas e historial.
- Validaciones, CRUD y persistencia.
- Diseño y sistema visual móvil.
- Versionado inicial y pruebas.
- Publicación web y preparación APK.

Aportes ECM:

- Parte 1: autenticación backend, PR #87.
- Ajustes complementarios de autenticación.
- Cierre Parte 4, PR #93.
- Correcciones web, PR #95.
- Parte 6 móvil, PR #23.
- Integración web, PR #96.
- Integración móvil, PR #24.
- Preparación APK, PR #25.
- Despliegue web y QA previo.

### Daniel Gutierrez

Aportes históricos del semestre:

- Perfil público, mapa, alertas y cuenta.
- Servidor Express inicial.
- Endpoints de mascotas e historial.
- Datos iniciales y persistencia.
- Componentes reutilizables y CRUD móvil.
- API pública y pruebas EC4.

Aportes ECM:

- Parte 3: autenticación móvil.
- Referencia a5dc284 y PR #22.
- Despliegue de API ECM.
- QA API producción.

### Evidencia de contribuciones

- [PR Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pulls).
- [PR Android](https://github.com/heycamQC/petpass-movil/pulls).
- [Commits Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/commits/main/).
- [Commits Android](https://github.com/heycamQC/petpass-movil/commits/main/).

Las contribuciones se documentan según el
historial y los informes disponibles.

La revisión definitiva de autoría, tablero,
prototipo y evidencia UX debe realizarse
con el equipo y sus referencias reales.

## 11. Decisiones técnicas

| Decisión | Justificación |
|---|---|
| API REST compartida | Centralizar reglas y evitar datos independientes entre clientes |
| React y Vite | Mantener componentes web y flujo de desarrollo |
| React Native y Expo | Aprovechar conocimientos React y funcionalidades nativas |
| SQLite | Simplificar persistencia dentro del alcance académico |
| Tokens opacos | Mantener sesiones gestionadas por el backend |
| Control de propiedad | Restringir acceso a recursos privados |
| UUID | Separar identificación pública de recursos internos |
| Consentimientos | Limitar información pública del tutor |
| HTTPS | Proteger comunicación y permitir funciones de navegador |
| Reconsulta | Mantener integración sin infraestructura en tiempo real |
| EAS Build | Distribuir una APK independiente |
| Tags de producto | Identificar los commits realmente evaluados |

## 12. Retrospectiva

### 12.1. Planificado frente a entregado

| Plan o necesidad ECM | Entrega / evidencia | Estado |
|---|---|---|
| Autenticación básica y sesiones | Partes 1-3 e I-01 | Implementado |
| Recursos privados por tutor | Parte 4 y S05 | Implementado; escritura ajena rechazada en producción (S05, E10) |
| Perfil público y privacidad | Partes 4-6 e I-02 | Implementado mediante UUID y consentimiento |
| Carnet compartible | PDF web y PNG Android | Implementado |
| Historial médico | Partes 4-6 | Implementado |
| Alertas y estado de pérdida | Partes 4-6 | Implementado |
| Mapa, GPS y contacto | Partes 5-6 | Implementado; GPS revalidado en HTTPS |
| Integración multiplataforma | I-02, PR #96 y #24 | Implementado mediante API compartida |
| Publicación de servicios | Render y EAS | Producto publicado y APK compilada |
| QA APK real | A01-A17 | 17/17 PASA reportado |
| Cierre y versionado | Parte 7, PR #97, #98, #26 y #27 | Tags verificados; Releases publicadas según confirmación; aceptación final pendiente |

La tabla resume el alcance documentado en ECM.

Las propuestas adicionales del Plan Maestro
o del tablero deben verificarse antes de
atribuirlas como compromisos originales.

### 12.2. Backlog residual

| Pendiente | Motivo | Propuesta futura |
|---|---|---|
| Recuperación por correo | No existe proveedor de envío | Integrar proveedor y flujo seguro |
| Persistencia durable | SQLite efímera en Render Free | Almacenamiento persistente |
| Copias de seguridad | No se garantiza persistencia de producción | Estrategia de respaldo y recuperación |
| Sincronización en tiempo real | MVP basado en reconsulta | Evaluar canal permanente o notificaciones |
| Dependencias Expo | Tres vulnerabilidades moderadas reportadas | Actualización compatible y regresión |
| Optimización web | Advertencia de tamaño del bundle | Evaluar división de código |
| Monitorización | Alcance académico actual | Implementar observabilidad |
| Automatización QA | Validación principalmente manual | Pruebas reproducibles de regresión |

Las propuestas futuras no representan
funcionalidades implementadas ni se consideran
compromisos originales sin evidencia del plan.

### 12.3. Aprendizajes verificables

#### Aprendizaje 1. Integración y preservación del producto

La recuperación del revert web mostró la
importancia de controlar el contenido de las
ramas antes de consolidar una entrega.

Evidencia: PR #96 y comparación de árboles.

Mejora futura: establecer verificaciones de
contenido y regresión antes de cada merge.

#### Aprendizaje 2. Diferencias entre HTTP local y HTTPS

La limitación de GPS de la Parte 5 evidenció
las diferencias entre un entorno local y un
contexto seguro de producción.

Evidencia: 48/49 PASA y revalidación GPS HTTPS.

Mejora futura: validar funcionalidades dependientes
de permisos en ambos entornos.

#### Aprendizaje 3. Expo Go no sustituye una APK instalada

Una aplicación ejecutada mediante Expo Go
no acredita por sí sola la instalación y
funcionamiento del artefacto final.

Evidencia: EAS Build y A17 en dos Android.

Mejora futura: incluir regresión nativa temprana
sobre instalaciones reales.

#### Aprendizaje 4. Seguridad más allá de la interfaz

Ocultar controles de edición no sustituye las
comprobaciones de autorización del backend.

Evidencia: S05, consulta propia HTTP 200,
consulta ajena HTTP 404, canEdit=false y PUT ajeno HTTP 404 con integridad comprobada (E10).

Mejora futura: incorporar pruebas automatizadas
de lectura y escritura con cuentas aisladas
en un entorno controlado.

#### Aprendizaje 5. Persistencia y demostraciones

El almacenamiento efímero puede afectar cuentas,
sesiones y recursos utilizados en la demostración.

Evidencia: limitaciones del despliegue Render
documentadas en el proyecto.

Mejora futura: almacenamiento durable y preparación
de datos ficticios reproducibles.

## 13. Limitaciones conocidas

### Producción

- Almacenamiento SQLite efímero en Render Free.
- Posibles pérdidas de datos y sesiones.
- Posible recreación de UUID de recursos semilla.
- Arranques en frío.
- No garantizar persistencia permanente.

### Web

Build satisfactorio reportado con advertencia
de tamaño de chunk superior a 500 kB.

La advertencia no constituye un fallo de build.

### Android

Auditoría previa:

- Tres vulnerabilidades moderadas.
- Expo -> @expo/fingerprint -> minimatch.
- GHSA-g3hv-75wg-m249.
- GHSA-c859-jr93-m5j4.

La auditoría fue reportada tanto para npm audit
como para npm audit --omit=dev.

No se afirma explotabilidad ni auditoría limpia.

No ejecutar npm audit fix --force durante el
cierre, para evitar cambios incompatibles de SDK.

Android permite HTTP local para desarrollo.
Producción utiliza HTTPS.

### Funcionalidades

- Recuperación por correo sin proveedor.
- Sincronización mediante reconsulta.
- Sin sincronización permanente en tiempo real.
- Datos ficticios para QA y demostración.
- No se afirma cifrado integral de SQLite.

## 14. Control de cambios documental

### 14.1. Primera integración documental

Rama inicial:

docs/ecm-cierre-final.

Pull Requests integrados:

- [Web #97](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/97).
- [Android #26](https://github.com/heycamQC/petpass-movil/pull/26).

### 14.2. Nuevo ciclo de correcciones

Rama:

docs/ecm-correcciones-finales.

Main de partida Web:

0bd1a8216abefcd755a0fece1122f9121d9e6249.

Main de partida Android:

da2c9f4c99ce67c7e76c7bc415d539c9ecdd08ce.

### 14.3. Verificación inicial de diferencias

Web respecto a 8b6b69e:

```text
M PRUEBAS.md
M README.md
A docs/ecm/ARQUITECTURA_ECM.md
A docs/ecm/INTEGRACION_I02.md
A docs/ecm/PARTE7_CIERRE_FINAL.md
```

Android respecto a 20004e9:

```text
M README.md
A docs/ecm/PARTE7_QA_APK_SOLEDAD.md
```

Las diferencias anteriores corresponden a los
PR documentales iniciales.

Ambas nuevas ramas se verificaron desde
los SHA esperados.

Los cambios locales de PRUEBAS.md se conservaron
en la nueva rama Web y se revisaron sin perderlos.

### 14.4. Correcciones solicitadas y realizadas

Web:

- README.md.
- PRUEBAS.md.
- PARTE7_CIERRE_FINAL.md.
- Verificación de ARQUITECTURA_ECM.md.
- Verificación de INTEGRACION_I02.md.

Android:

- README.md.
- PARTE7_QA_APK_SOLEDAD.md.

La incorporación de evidencias adicionales
queda limitada a archivos reales revisados
y autorizados.

No modificar código, dependencias, configuración,
servicios Render ni datos semilla.

### 14.5. Integración de correcciones

| Repositorio | PR de correcciones | Commit de trabajo | Main tras PR | Estado |
|---|---|---|---|---|
| Web/API | [#98](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/98) | `ec9a3af` | `98329dc7fa95dcd108e1d19820785e027134fdc1` | Integrado |
| Android | [#27](https://github.com/heycamQC/petpass-movil/pull/27) | `debaf2c` | `3835d82973b74924884b8ac8d09e1828682a8423` | Integrado |

La verificación Git posterior a los merges confirma respecto a `8b6b69e` y `20004e9` exactamente las rutas documentales indicadas en 14.3, sin cambios funcionales ni de configuración. Respecto a los PR #97/#26, el último ciclo modificó tres documentos web y dos móviles. El ajuste de orden de los README y PRUEBAS.md se prepara a partir de estos SHA, sin alterar el código ni las matrices de resultados. El PR de este ajuste aún debe integrarse; no se atribuye un SHA futuro.

## 15. Tags y Releases

| Repositorio | Tag | SHA objetivo | Estado |
|---|---|---|---|
| Web/API | v1.1.0 | `8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f` | Verificado en remoto (`e1d77eef56ed1b98f828d0023c1dd8b3453f8896`) |
| Android | v1.1.0 | `20004e97b88f79c64c0d009b62a16882d5e6b28c` | Publicado y verificado el 10/12/2026 (`9856580bd39d6bb3998d1dd57af9f6e727c77e2b`) |

Tags históricos que deben conservarse:

- Web/API: v1.0 y v1.0.1.
- Android: v1.0.0.

Los tags ECM identifican los commits de producto.

No deben apuntar automáticamente al HEAD
documental posterior.

### Releases

- [Web/API v1.1.0](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/releases/tag/v1.1.0).
- [Android v1.1.0](https://github.com/heycamQC/petpass-movil/releases/tag/v1.1.0).

Las dos Releases v1.1.0 fueron publicadas según confirmación de la responsable del cierre el 10/12/2026. Los tags se verificaron mediante Git remoto. La apertura de las Releases y la descarga del adjunto APK quedan como comprobación final por el equipo; no se acredita aquí una descarga independiente.

No crear Releases duplicadas ni modificar tags históricos.

## 16. Checklist de cierre

- [x] Integración web PR #96.
- [x] Integración móvil PR #24.
- [x] Preparación APK PR #25.
- [x] PR documental Web #97 integrado.
- [x] PR documental Android #26 integrado.
- [x] Main de partida de ambos repositorios verificado.
- [x] Nuevas ramas documentales creadas.
- [x] Dispositivo A identificado.
- [x] Dispositivo B identificado.
- [x] QA APK inicial reportado.
- [x] A17, B1-B7 reportadas como PASA.
- [x] Comprobaciones visuales de S05 reportadas.
- [x] Consultas HTTP de aislamiento ejecutadas.
- [x] Permisos de alerta comprobados.
- [x] Sesiones temporales cerradas.
- [x] S05 completo: 10/10 subcomprobaciones, ejecución complementaria del 10/12.
- [x] Evidencias textuales revisadas; capturas originales no incluidas en los ZIP.
- [x] README y matriz oficial revisados; ajuste de orden preparado.
- [x] Informe QA Android revisado.
- [x] Arquitectura e I-02 conservados y revisados.
- [ ] Retrospectiva contrastada con el Plan Maestro.
- [x] Nuevos PR de correcciones creados.
- [x] Revisión documental de los PR #98 y #27 realizada; integrados según Git.
- [x] Merge documental de ambos repositorios.
- [x] Diff posterior al merge verificado.
- [x] Tag Web revalidado.
- [x] Tag Android creado o verificado.
- [x] Publicación de ambas Releases confirmada por la responsable del cierre.
- [ ] Comprobar apertura de ambas Releases y descarga del adjunto APK.
- [ ] Integrar y verificar los últimos PR exclusivamente documentales.
- [ ] Entrega aceptada por Heidy y el equipo.

### Preparación académica posterior

- [ ] PDF de diapositivas disponible en repositorio.
- [ ] Ensayo de presentación, demostración y defensa.

La preparación de la defensa corresponde a una
actividad posterior al cierre técnico ECM.

## 17. Conclusión

El producto ECM está publicado y versionado. Los PR de Soledad #97 y #98 (web/API) y #26 y #27 (Android) están integrados; las comparaciones Git contra los commits de producto confirmaron únicamente cambios documentales. El QA final consolidado registra 22 PASA, 0 FALLA y 0 PARCIAL en la matriz final (17/17 APK reportadas y 5/5 servicios públicos).

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

Las dos Releases v1.1.0 fueron publicadas según confirmación de la responsable del cierre el 10/12/2026. Los tags se verificaron mediante Git remoto. La apertura de las Releases y la descarga del adjunto APK quedan como comprobación final por el equipo; no se acredita aquí una descarga independiente.

El cierre técnico documental queda listo para aceptación del equipo después de integrar este último ajuste y comprobar los enlaces. El PDF de las diapositivas, el ensayo y la defensa pertenecen al Hito 5; no constituyen una nueva fase de desarrollo ECM.

No se requiere modificar código, desplegar Render ni recompilar la APK. La incidencia de persistencia observada el 10/12 permanece documentada en PRUEBAS.md; no se garantiza persistencia durable.

La validación Android de 17/17 y los resultados de servicios públicos corresponden a los reportes del equipo, no a una ejecución independiente adicional.

## 18. Referencias

- [README Web](../../README.md).
- [Matriz oficial de pruebas](../../PRUEBAS.md).
- [Integración I-02](INTEGRACION_I02.md).
- [Arquitectura ECM](ARQUITECTURA_ECM.md).
- [README Android](https://github.com/heycamQC/petpass-movil/blob/main/README.md).
- [QA APK Soledad](https://github.com/heycamQC/petpass-movil/blob/main/docs/ecm/PARTE7_QA_APK_SOLEDAD.md).
- Guía de correcciones y cierre definitivo del 09/12/2026.
- Registros de PowerShell y reportes QA del equipo.
