# ECM — PARTE 5: MEJORAS FUNCIONALES Y VISUALES WEB

**Proyecto:** PetPass La Paz  
**Responsable:** Soledad Vásquez  
**Asignación:** Parte 5
**Fecha del informe:** 7 de diciembre de 2026  
**Rama de trabajo:** `feat/ecm-web-enhancements`  
**Rama de integración:** `integration/ecm`  
**Revalidación y correcciones finales:** Heidy QC
**Estado:** Implementación integrada mediante PR #94; QA local consolidado; pendiente PR de correcciones finales. Parte 7 conserva la revalidación GPS en HTTPS.

---

## 1. Introducción

El presente informe documenta el desarrollo, implementación, pruebas y mejoras funcionales y visuales correspondientes a la Parte 5 del proyecto PetPass.

Esta etapa se concentra en la integración de funcionalidades web con el backend, la persistencia de información mediante SQLite, el manejo de mascotas, la generación de carnets digitales, los perfiles públicos, las alertas, el historial médico y la visualización geográfica de lugares.

Adicionalmente, se realizaron ajustes de interfaz para mejorar la presentación visual, la navegación y la experiencia de usuario.

La implementación fue asumida por Soledad Vásquez y se trabajó en la rama `feat/ecm-web-enhancements`.

El objetivo de la entrega es proporcionar una versión web funcional, integrada y preparada para la revisión correspondiente antes de su incorporación a la rama de integración del equipo.

## 2. Objetivos

### 2.1. Objetivo general

Implementar, integrar y validar las mejoras funcionales y visuales de PetPass Web, garantizando su comunicación con el backend y una experiencia de usuario consistente.

### 2.2. Objetivos específicos

- Integrar las páginas web con los endpoints reales de la API.
- Garantizar el aislamiento de los datos privados entre usuarios.
- Implementar y verificar las operaciones de gestión de mascotas.
- Generar carnets digitales con códigos QR reales.
- Permitir el acceso a perfiles públicos mediante identificadores UUID.
- Respetar las autorizaciones de privacidad del tutor.
- Implementar funcionalidades de contacto mediante llamadas y WhatsApp.
- Integrar la visualización de lugares mediante mapas geográficos.
- Verificar la gestión del historial médico y las alertas.
- Mejorar la presentación visual y la adaptación a distintos dispositivos.
- Ejecutar pruebas funcionales y técnicas.
- Preparar la documentación y entrega mediante GitHub.

## 3. Entorno tecnológico

| Tecnología | Utilización |
|---|---|
| React | Desarrollo de interfaces web |
| Vite | Entorno de desarrollo y compilación |
| JavaScript y JSX | Implementación de componentes y funcionalidades |
| CSS | Diseño visual y adaptación responsive |
| React Router | Navegación entre páginas |
| Node.js | Entorno de ejecución del backend |
| Express | API REST |
| SQLite | Persistencia de datos |
| React QR Code | Generación de códigos QR |
| Leaflet | Visualización de mapas |
| OpenStreetMap | Cartografía |
| Lucide React | Iconografía |
| jsPDF | Generación de documentos PDF |
| html2canvas | Captura del carnet para exportación |
| Git y GitHub | Control de versiones e integración |

### 3.1. Versiones reportadas anteriormente

- Node.js: `v24.22.3`
- npm: `11.19.1`
- React Router: `7.18.5`
- Leaflet: `1.9.4`
- React QR Code: `2.2.0`

Estas versiones corresponden al entorno reportado por Soledad. En la revalidación de Heidy se confirmó Node.js v24.20.0 y Vite 8.3.4. Las actualizaciones de dependencias de desarrollo se detallan en la sección 5.1.

### 3.2. Entorno de pruebas

Se utilizó un entorno de desarrollo local con frontend React, backend Express y una base SQLite de prueba.

Durante el ciclo original de Soledad se utilizó el backend local en el puerto `3002`. En la revalidación de Heidy se utilizó la API local en el puerto `3000` y Vite en el puerto `5173`, con acceso LAN para las pruebas desde otro dispositivo.

Las pruebas emplearon datos ficticios y diferentes cuentas para verificar la separación de información entre tutores.

## 4. Implementación funcional

### 4.1. Autenticación y cuentas

Se verificaron las funcionalidades de registro, inicio de sesión y acceso a la información del tutor.

Las operaciones privadas utilizan los mecanismos de autenticación existentes y se mantiene la validación de acceso a los recursos correspondientes.

Se contemplaron pruebas de actualización de información, persistencia de sesión y recuperación de contraseña sin simular el envío de correos electrónicos.

### 4.2. Gestión de mascotas

Se trabajó con las funcionalidades de:

- Registro de mascotas.
- Consulta de mascotas pertenecientes al tutor.
- Edición de información.
- Eliminación de mascotas.
- Selección de especie.
- Gestión de fotografías.
- Compresión y validación de imágenes.
- Conservación o eliminación de fotografías existentes.

Las operaciones utilizan la API y deben reflejar los cambios reales almacenados en SQLite.

### 4.3. Carnet digital

El carnet permite mostrar la información de identificación de una mascota.

Incluye fotografía, nombre, especie, raza, edad, tutor, identificador PetPass y código QR.

El QR se genera mediante `react-qr-code` y contiene un enlace al perfil público utilizando un UUID.

Esto permite diferenciar el identificador público del identificador numérico privado de la mascota.

#### Mejoras visuales posteriores

Se realizaron los siguientes ajustes:

- Simplificación del diseño.
- Eliminación de elementos decorativos innecesarios.
- Mejora de la fotografía.
- Mejor presentación del código QR.
- Eliminación de la URL extensa visible debajo del QR.
- Separación de los botones de impresión y descarga.
- Incorporación de iconos.
- Ajustes de estilos responsive.

También se incorporó una opción de descarga directa mediante `jspdf` y `html2canvas`.

Esta última funcionalidad amplía el alcance original de la guía, que únicamente contemplaba impresión y guardado desde el navegador. La revalidación de Heidy confirmó la descarga, conservación de fotografía y diseño, e identificación del QR del PDF. Se restauró además la acción de copiar el enlace público, sin volver a mostrar permanentemente la URL extensa.

### 4.4. Perfil público de mascotas

El perfil público consulta:

`GET /api/publico/mascotas/:publicId`

Permite mostrar la información autorizada de una mascota sin exigir que el visitante inicie sesión.

La página contempla:

- Fotografía de la mascota.
- Nombre, especie y raza.
- Estado de pérdida.
- Información autorizada del tutor.
- Acciones de llamada y WhatsApp.
- Preparación voluntaria de ubicación.
- Pantallas de carga y error.

Los datos privados no deben mostrarse cuando el tutor no autoriza compartirlos.

#### Mejoras visuales posteriores

Se simplificó la interfaz pública para utilizar una tarjeta principal con fotografía, información de la mascota, tutor y acciones de contacto.

También se incorporó una flecha de regreso, iconos y una presentación consistente con los colores de PetPass.

Se redujo la cantidad de tarjetas y elementos decorativos.

### 4.5. Historial médico

Se trabajó con las funcionalidades de creación, consulta, edición, filtrado y eliminación de registros médicos.

Se contemplaron validaciones de fechas, tipos de registros y próximos controles.

El acceso a esta información corresponde al tutor propietario de la mascota.

### 4.6. Alertas

Se trabajó con los tipos de alerta:

- Mascota perdida.
- Adopción.
- Emergencia.

Se contemplaron funcionalidades de creación, edición, consulta, resolución, reactivación y eliminación.

También se verificó el comportamiento de «Mis alertas» y la disponibilidad de controles según el autor.

El estado de pérdida de una mascota debe mantenerse sincronizado con sus alertas activas correspondientes.

### 4.7. Mapa y lugares

Se integró un mapa mediante Leaflet y OpenStreetMap.

La interfaz incluye filtros para mostrar:

- Todos los lugares.
- Parques.
- Veterinarias.
- Lugares Pet Friendly.

También incorpora búsqueda, selección de lugares, información detallada y enlaces a Google Maps.

Las ubicaciones no verificadas permanecen disponibles en el listado sin asignarles coordenadas ficticias.

#### Mejoras visuales posteriores

Se reorganizó la lista de lugares para reducir la cantidad de información visible simultáneamente.

Se incorporaron:

- Iconos de categorías.
- Tarjetas compactas.
- Etiquetas de verificación.
- Botón para mostrar más resultados.
- Tarjeta de información del lugar seleccionado.
- Botón de Google Maps con iconografía.
- Mejoras de espaciado y adaptación responsive.

Se conservó el verde oliva característico de las tarjetas correspondientes a parques.

## 5. Resultados de QA automatizado

Durante el ciclo anterior se reportaron los siguientes resultados:

| Prueba | Resultado |
|---|---|
| `qa-auth.mjs` | 28/28 PASA |
| `qa-resources.mjs` | 61/61 PASA |
| Total de respuestas HTTP verificadas | 89/89 PASA |

**Resultado reportado: 89 de 89 comprobaciones automatizadas aprobadas.**

Estos valores corresponden al ciclo de pruebas anterior y no representan una nueva ejecución posterior a los ajustes estéticos.

### 5.1. Verificaciones técnicas y corrección de dependencias

| Comprobación | Entrega original de Soledad | Revalidación de Heidy |
|---|---|---|
| ESLint | PASA reportado | PASA |
| Compilación Vite | PASA reportado | PASA (2.499 módulos; último build tras ajustes: 637 ms) |
| Auditoría de producción | 0 vulnerabilidades reportadas | 0 vulnerabilidades reportadas |
| Auditoría completa | 3 moderadas y 1 crítica | 0 vulnerabilidades reportadas después de `npm audit fix` y `npm ci` |
| Instalación reproducible | — | `npm ci`: 179 paquetes instalados, 180 auditados tras corrección |
| `git diff --check` | PASA reportado | Sin errores de espacios; avisos LF/CRLF en Windows |

La simulación `npm audit fix --dry-run` precedió a la corrección, aplicada sin `--force`. Solo cambió `package-lock.json` (29 inserciones, 21 eliminaciones); `package.json` y las dependencias funcionales permanecieron intactos.

| Dependencia de desarrollo | Antes | Después |
|---|---|---|
| eslint | 10.13.0 | 10.16.0 |
| cross-spawn | 7.0.6 | 7.1.2 |
| minimatch | 10.2.6 | 11.0.10 |
| @eslint/config-array | 0.23.5 | 0.23.7 |
| brace-expansion | 5.0.12 | 5.1.2 |
| @isaacs/nonrecursive-glob-match | No instalada | 1.1.0 |

La auditoría de npm es una comprobación puntual contra los avisos disponibles, no una garantía absoluta de seguridad. Permanecen dos avisos no bloqueantes: script postinstall de core-js@3.51.0 bloqueado por la política de instalación y chunk principal superior a 500 kB. No se modificaron las políticas ni se forzaron instalaciones.

Los 89 casos HTTP de la sección 5 corresponden al ciclo previo y no se contabilizan como una nueva ejecución en este cierre web. El backend permanece sin cambios respecto a la Parte 4 aprobada.

## 6. Matriz de pruebas funcionales W-01 a W-25

El informe original contenía un corte preliminar de 21/25 y un reporte final de 25/25 de Soledad. Se conserva la matriz original como evidencia histórica reportada por su responsable, no como una nueva ejecución independiente. La regresión de Heidy se registra separadamente en la sección 7. El resultado de W-24 se reforzó tras restaurar la acción de copiar enlace; W-20 conserva una limitación de GPS local.

| ID | Prueba | Estado reportado |
|---|---|---|
| W-01 | Autenticación, Mi Cuenta y recuperación | PASA |
| W-02 | Aislamiento de mascotas entre cuentas | PASA |
| W-03 | Protección de recursos privados | PASA |
| W-04 | Crear, editar y eliminar mascotas | PASA |
| W-05 | Especie, fotografía y compresión | PASA |
| W-06 | Conservar, eliminar y cambiar fotografía | PASA |
| W-07 | Carnet y escaneo QR desde celular | PASA |
| W-08 | Perfil público en incógnito y teléfono invitado | PASA |
| W-09 | QR inválido y perfil no disponible | PASA |
| W-10 | Combinaciones de consentimiento | PASA |
| W-11 | Llamadas y WhatsApp autorizados | PASA |
| W-12 | GPS y permisos de ubicación | PASA |
| W-13 | Historial médico y validaciones | PASA |
| W-14 | Eliminación y próximos controles | PASA |
| W-15 | Alertas públicas y controles del autor | PASA |
| W-16 | Creación de alertas | PASA |
| W-17 | Editar, resolver y eliminar alertas | PASA |
| W-18 | Sincronización de alertas de pérdida | PASA |
| W-19 | Mapa, filtros y lugares | PASA |
| W-20 | GPS del mapa y manejo de fallas | PASA |
| W-21 | Errores de API y operaciones HTTP | PASA |
| W-22 | Diseño responsive y formularios | PASA |
| W-23 | Lint, build y versión de producción | PASA |
| W-24 | Copiar enlace e imprimir carnet | PASA |
| W-25 | Compartir alerta pública | PASA |

## Resultados finales de pruebas originales

- Soledad reportó 25/25 casos funcionales W-01 a W-25 y 89/89 respuestas HTTP del ciclo previo.
- La revalidación independiente de Heidy no repitió exactamente toda la matriz W ni las suites HTTP. Sus resultados reales se detallan a continuación.

## 7. QA final complementario — Heidy

Pruebas manuales reportadas en dos bloques consecutivos, sobre la web con las correcciones del carnet y del selector. Los identificadores de esta matriz son independientes de los W-01 a W-25 originales.

| ID | Caso | Resultado |
|---|---|---|
| A-01 | Iniciar y cerrar sesión | PASA |
| A-02 | Visualizar y editar Mi Cuenta | PASA |
| A-03 | Guardar cambios y recibir confirmación | PASA |
| A-04 | Controles de privacidad | PASA |
| B-01 | Registrar mascota con fotografía | PASA |
| B-02 | Fotografía circular en selector | PASA |
| B-03 | Borde de selección | PASA |
| B-04 | Cambiar entre dos mascotas | PASA |
| B-05 | Editar datos y fotografía | PASA |
| B-06 | Eliminar fotografía sin eliminar mascota | PASA |
| B-07 | Eliminar mascota con confirmación | PASA |
| C-01 | Datos reales de tutor y mascota | PASA |
| C-02 | Copiar enlace público | PASA |
| C-03 | Abrir enlace en incógnito | PASA |
| C-04 | Escanear QR desde otro dispositivo | PASA |
| C-05 | Imprimir únicamente carnet | PASA |
| C-06 | Descargar PDF | PASA |
| C-07 | Conservar fotografía y diseño en PDF | PASA |
| C-08 | Escanear QR del PDF | PASA |
| D-01 | Acceder sin sesión | PASA |
| D-02 | Ocultar nombre y teléfono sin consentimiento | PASA |
| D-03 | Mostrar nombre autorizado | PASA |
| D-04 | Mostrar teléfono autorizado | PASA |
| D-05 | Abrir marcador telefónico | PASA |
| D-06 | Abrir WhatsApp sin envío automático | PASA |
| D-07 | Solicitar ubicación y preparar enlace GPS | PASA |
| D-08 | UUID inválido con error controlado | PASA |
| E-01 | Crear registro médico | PASA |
| E-02 | Editar registro médico | PASA |
| E-03 | Filtrar por tipo | PASA |
| E-04 | Visualizar próximo control | PASA |
| E-05 | Eliminar registro médico | PASA |
| F-01 | Crear alerta de mascota propia | PASA |
| F-02 | Filtrar por categoría y Mis alertas | PASA |
| F-03 | Editar alerta propia | PASA |
| F-04 | Resolver y reactivar | PASA |
| F-05 | Comprobar estado perdido | PASA |
| F-06 | Compartir alerta | PASA |
| F-07 | Eliminar alerta | PASA |
| G-01 | Visualizar mapa geográfico | PASA |
| G-02 | Buscar lugares | PASA |
| G-03 | Filtrar por categoría | PASA |
| G-04 | Seleccionar marcadores y lugares | PASA |
| G-05 | Abrir Google Maps | PASA |
| G-06 | Mi ubicación o aviso de limitación | LIMITACIÓN DOCUMENTADA |
| H-01 | Diseño escritorio | PASA |
| H-02 | Diseño tamaño móvil | PASA |
| H-03 | Botones, fotografías y formularios | PASA |
| H-04 | Mensajes de error y confirmación | PASA |

**Balance:** 48 PASA, 0 FALLA, 1 LIMITACIÓN DOCUMENTADA; 49 casos revisados. Primera tanda: 34 aprobados; segunda: 14 aprobados y un intento de ubicación con aviso controlado. No se certifica el éxito de la obtención de coordenadas en G-06.

**Evidencia G-06:** «No se pudo obtener ubicación. Revisa permisos y conexión segura». `MapPage.jsx` captura el error y `resourceUi.js` devuelve ese mensaje. La causa exacta no está determinada; el contexto HTTP LAN, los permisos o el proveedor de ubicación pueden influir. Repetir en Parte 7 mediante HTTPS con permisos autorizados. D-07 fue reportado PASA por separado.

No se envió un mensaje ni se efectuó una llamada como requisito de las pruebas de apertura. No se afirma una nueva comprobación exhaustiva de recuperación por correo ni de las cuatro combinaciones de consentimiento más allá de los casos registrados. La recuperación por correo permanece fuera del alcance funcional sin proveedor.

## 8. Mejoras visuales adicionales

Después de las comprobaciones funcionales iniciales se realizó una revisión estética de PetPass Web.

### 8.1. Carnet digital

Se simplificó la composición, retirando elementos que recargaban visualmente la tarjeta.

Se mejoraron el QR, la fotografía y los controles de impresión y descarga.

### 8.2. Mapa

Se reorganizó la distribución de filtros, mapa, lista y detalle del lugar.

Se redujo la repetición de información, se incorporaron iconos y se mejoró la apariencia del botón Google Maps.

### 8.3. Perfil público

Se simplificó el diseño, utilizando una tarjeta principal en lugar de múltiples secciones independientes.

Se mantuvieron las funcionalidades de contacto y privacidad.

También se mejoró la presentación de los errores.

### 8.4. Consistencia visual

Las mejoras buscan preservar los colores y características originales de PetPass:

- Fondo crema.
- Verde oliva.
- Azul pastel.
- Bordes redondeados.
- Iconografía uniforme.
- Tipografías Poppins y MuseoModerno.

Los cambios visuales deben comprobarse en distintos tamaños de pantalla antes de la entrega.

## 9. Correcciones de cierre y regresión final

Heidy trabajó en `fix/ecm-parte5-final`, sobre el commit integrado `1132e51`.

- OBS-P5-01: restauración de Copiar enlace público, con confirmación y alternativa manual cuando el portapapeles no está disponible. C-02/C-03 PASA.
- OBS-P5-02: corrección de vulnerabilidades de desarrollo, sin `--force`; instalación reproducible, lint, build y ambas auditorías satisfactorios.
- OBS-P5-03: consolidación del presente documento, diferenciando el reporte original de las pruebas complementarias.
- OBS-P5-04: descarga PDF, conservación del diseño y lectura de QR reportadas PASA (C-06 a C-08).
- OBS-P5-05: referencias Git de implementación e integración verificadas mediante terminal; PR final de correcciones pendiente.
- OBS-P5-06: rediseños de mapa, carnet y perfil público revalidados, salvo G-06 como limitación documentada.
- Ajuste adicional: `PetSelector` muestra fotografías circulares sin relleno gris y reconoce el estado seleccionado, con borde visual y accesibilidad. B-02 y B-03 PASA.

No se modificaron el backend, la autenticación ni el contrato de API. Última compilación de los cinco archivos de corrección: PASA, 637 ms, 2.499 módulos. Se requiere una comprobación Git y técnica final antes del commit, sin reabrir el alcance de la implementación.

## 10. Limitaciones y observaciones

### 10.1. Dirección del QR

Las URL que utilizan `localhost` únicamente son accesibles localmente en el dispositivo correspondiente.

Para comprobar el QR desde un teléfono externo se necesita un origen web accesible desde ese dispositivo.

En producción será necesaria una dirección HTTPS aprobada.

### 10.2. Geolocalización

La geolocalización del navegador puede requerir un contexto seguro.

El acceso desde una IP local mediante HTTP puede presentar restricciones de permisos.

Esto debe diferenciarse de los errores de carga del perfil público o del QR.

### 10.3. Generación de PDF

El nuevo exportador PDF debe verificarse debido a posibles limitaciones de captura con fotografías externas, fuentes y elementos SVG.

La descarga, el diseño, fotografía y QR del PDF fueron validados por Heidy en los casos C-06 a C-08. La comprobación HTTPS de producción se reserva a la Parte 7.

### 10.4. Alcance de dependencias

La incorporación de `lucide-react`, `jspdf` y `html2canvas` amplía el alcance inicial contemplado en la guía.

La revisión técnica confirmó la instalación, compilación y auditorías; las bibliotecas se conservan. La implementación original ya se integró por PR #94.

### 10.5. Estilos compartidos

Se realizaron cambios de CSS en páginas específicas.

Se debe comprobar que no afecten inadvertidamente a otros componentes, especialmente modales, navegación y pantallas relacionadas.

## 11. Archivos modificados

La implementación de Soledad (PR #94) contiene 21 archivos afectados respecto a `37b9749`: 16 modificados, 5 añadidos, ninguno eliminado (3.231 inserciones, 1.263 eliminaciones). Incluye las páginas, componentes, estilos, utilidades, configuración y dependencias previstos, así como este informe. El backend no cambió.

La rama de cierre, antes de incorporar este documento, contiene exactamente cinco archivos modificados (124 inserciones, 32 eliminaciones):

- `package-lock.json`
- `src/components/PetSelector/PetSelector.css`
- `src/components/PetSelector/PetSelector.jsx`
- `src/pages/DigitalCardPage.css`
- `src/pages/DigitalCardPage.jsx`

El sexto archivo será `docs/ecm/PARTE5_WEB_ENHANCEMENTS.md`. No incluir `.env.local`, bases de datos, credenciales, tokens ni artefactos de compilación.

## 12. Control de versiones

| Referencia | Valor confirmado |
|---|---|
| I-01, referencia de guía | `6251123c263d90c5bae6dc42858fa22d82902f6a` |
| Parte 4, código integrado | `3c82e993d3beccd6e0afe2cd1cf708c6b0988ff7` |
| Parte 4, cierre documental | `37b97491c6a1e8e8932567732366727209c90816` |
| Rama original Parte 5 | `feat/ecm-web-enhancements` |
| Commit de implementación de Soledad | `9d3ac01` |
| PR de implementación | [#94](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/94) |
| Commit integrado original Parte 5 | `1132e51e3daaa8e5884dce0da51a5a8094d5d090` |
| Rama de correcciones de Heidy | `fix/ecm-parte5-final` |
| Destino de correcciones | `integration/ecm` |
| Commit y PR de cierre | Pendientes de creación al redactar este informe; consultar historial tras el merge |
| main protegido | `d058098f980f950a83a35352c546912b85a928f0`; diff vacío frente a `09b05ac` al integrar P5 |

## 13. Procedimiento de cierre

1. Incorporar este documento y revisar el diff de los seis archivos.
2. Ejecutar lint, build, auditoría completa y de producción, y `git diff --check`.
3. Crear commit en `fix/ecm-parte5-final` y push de esa rama.
4. Abrir PR hacia `integration/ecm`, revisar archivos y fusionar con merge commit.
5. Actualizar la rama local mediante fast-forward, registrar el SHA integrado real y verificar que `main` y el backend permanezcan intactos.
6. Continuar con Parte 6 móvil. Mantener G-06 como prueba pendiente en HTTPS para Parte 7.

No fusionar a `main` en esta etapa.

## 14. Resultados generales

La matriz original de Soledad registra 25/25 PASA reportados; la revalidación de Heidy registra 48/49 PASA y una limitación documentada, sin fallos reportados. Los 89 casos HTTP originales no se suman como nuevas pruebas de interfaz. El cierre técnico local es favorable y las correcciones están pendientes de integración Git. El alcance de producción, persistencia en Render y GPS HTTPS se mantiene para Parte 7.

## 15. Conclusiones

La Parte 5 de PetPass permitió avanzar en la integración funcional de la aplicación web con los servicios del backend, la gestión de recursos privados y públicos, y la experiencia de usuario.

La implementación del carnet digital, el perfil público, las alertas, el historial médico y el mapa contribuye a que la aplicación utilice información real y mantenga una estructura funcional coherente.

Las pruebas realizadas proporcionan evidencia de los avances alcanzados, mientras que los ajustes visuales adicionales mejoran la presentación general de la plataforma.

La revalidación local permite recomendar el cierre de la Parte 5 después de integrar las correcciones, sin esperar la prueba de GPS HTTPS. No implica certificación de producción.

## 16. Estado final del documento

**Estado:** QA LOCAL COMPLETADO CON UNA LIMITACIÓN DOCUMENTADA; PR DE CORRECCIONES PENDIENTE.

**Implementación original:** Soledad Vásquez (asumió la asignación originalmente prevista para Daniel).

**Revalidación y correcciones de cierre:** Heidy QC.

**PR original:** #94 integrado.

**PR de cierre:** pendiente al redactar. Destino `integration/ecm`.

**Seguimiento Parte 7:** revalidar geolocalización del mapa en HTTPS; conservar las limitaciones de almacenamiento de Render y recuperación de contraseña sin proveedor.
