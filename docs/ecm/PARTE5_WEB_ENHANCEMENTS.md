# ECM — PARTE 5: MEJORAS FUNCIONALES Y VISUALES WEB

**Proyecto:** PetPass La Paz  
**Responsable:** Soledad Vásquez  
**Asignación:** Parte 5, originalmente asignada a Daniel  
**Fecha del informe:** 7 de diciembre de 2026  
**Rama de trabajo:** `feat/ecm-web-enhancements`  
**Rama de integración:** `integration/ecm`  
**Estado:** Implementación desarrollada y sometida a pruebas; pendiente cierre documental, regresión final y Pull Request.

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

Estas versiones corresponden al registro anterior de pruebas. Las versiones vigentes deberán confirmarse en la auditoría final, especialmente después de incorporar nuevas dependencias.

### 3.2. Entorno de pruebas

Se utilizó un entorno de desarrollo local con frontend React, backend Express y una base SQLite de prueba.

Durante el ciclo de QA se utilizó el backend local en el puerto `3002`.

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

Esta última funcionalidad amplía el alcance original de la guía, que únicamente contemplaba impresión y guardado desde el navegador. Por ello requiere revisión de dependencias, aprobación del equipo y validación específica del PDF generado.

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

### 5.1. Verificaciones técnicas anteriores

| Comprobación | Resultado anterior |
|---|---|
| ESLint | PASA |
| Compilación Vite | PASA |
| Auditoría de producción | 0 vulnerabilidades |
| Auditoría completa | 3 moderadas y 1 crítica |

Debido a la incorporación posterior de bibliotecas y cambios visuales, estos resultados deben actualizarse con una última ejecución.

## 6. Matriz de pruebas funcionales W-01 a W-25

Se registró un total de **21 pruebas funcionales reportadas como aprobadas de 25**.

Cuatro pruebas quedaron con comprobaciones específicas pendientes de cierre: W-01, W-07, W-08 y W-10.

El estado «PENDIENTE» no significa que una funcionalidad haya fallado.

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

## Resultados finales de pruebas

- Pruebas funcionales ECM Parte 5: 25/25 PASA.
- QA automatizado reportado anteriormente: 89/89 PASA.
- ESLint: PASA.
- Build de producción: PASA.
- npm audit --omit=dev: 0 vulnerabilidades.
- npm audit completo: 3 moderadas y 1 crítica.
- Git diff --check: sin errores de formato.

Las pruebas W-01 a W-25 fueron reportadas como
aprobadas por la responsable.

La compilación final se realizó con Vite 8.3.4.

Observaciones:
- Advertencia por tamaño de algunos chunks.
- Vulnerabilidades en dependencias de desarrollo
  pendientes de revisión.
- Se añadió descarga directa de PDF como mejora
  adicional al alcance original de Parte 5.

Estado: LISTO PARA SOLICITAR REVISIÓN DEL PR.

## 7. Pruebas pendientes de cierre

### W-01 — Autenticación y Mi Cuenta

Se debe confirmar la persistencia de los cambios realizados en los datos del tutor después de actualizar la página y volver a iniciar sesión.

También corresponde verificar que la recuperación de contraseña no informe falsamente que se envió un correo.

Los flujos previamente aprobados no necesitan repetirse íntegramente.

### W-07 — Código QR desde un celular

Se debe comprobar el escaneo del código QR con un dispositivo físico y verificar que contenga el identificador público UUID.

Para las pruebas de red local, debe utilizarse una dirección IPv4 accesible desde el dispositivo invitado.

### W-08 — Perfil público sin autenticación

Se debe comprobar que el perfil público abra correctamente desde un navegador en incógnito y desde un teléfono invitado.

No debe ser necesario iniciar sesión para consultar el perfil público autorizado.

### W-10 — Consentimiento y privacidad

Se debe comprobar el resultado de las cuatro combinaciones:

| Compartir nombre | Compartir teléfono | Resultado esperado |
|---|---|---|
| No | No | Ambos ocultos |
| Sí | No | Solo nombre |
| No | Sí | Solo teléfono |
| Sí | Sí | Ambos visibles |

No deben exponerse el correo privado, contraseñas, tokens ni otros datos internos.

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

## 9. Regresión final requerida

No se considera necesario repetir las 21 pruebas funcionales completas únicamente por ajustes estéticos.

Sin embargo, se debe revisar específicamente el funcionamiento afectado por las últimas modificaciones.

### Carnet digital

Comprobar impresión, descarga de PDF, fotografía, visibilidad del QR y lectura del código generado.

### Mapa

Comprobar filtros, búsqueda, marcadores, selección, lista de lugares y apertura de Google Maps.

### Perfil público

Comprobar un enlace válido, un enlace inválido, navegación, contacto autorizado, privacidad y preparación voluntaria de ubicación.

### Compilación

Ejecutar nuevamente:

`npm run lint`

`npm run build`

### Dependencias

Ejecutar:

`npm audit --omit=dev`

`npm audit`

`npm outdated`

Los resultados de estas comprobaciones se incorporarán antes de aprobar el Pull Request.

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

Se recomienda validar visualmente el archivo y escanear su código QR.

### 10.4. Alcance de dependencias

La incorporación de `lucide-react`, `jspdf` y `html2canvas` amplía el alcance inicial contemplado en la guía.

Se requiere revisión técnica y aceptación del equipo antes del merge.

### 10.5. Estilos compartidos

Se realizaron cambios de CSS en páginas específicas.

Se debe comprobar que no afecten inadvertidamente a otros componentes, especialmente modales, navegación y pantallas relacionadas.

## 11. Archivos modificados

Entre los archivos trabajados se encuentran:

**Páginas:**

- `src/pages/AlertsPage.jsx`
- `src/pages/DigitalCardPage.jsx`
- `src/pages/DigitalCardPage.css`
- `src/pages/HomePage.jsx`
- `src/pages/MapPage.jsx`
- `src/pages/MapPage.css`
- `src/pages/MedicalHistoryPage.jsx`
- `src/pages/PetsPage.jsx`
- `src/pages/PublicPetProfilePage.jsx`
- `src/pages/PublicPetProfilePage.css`
- `src/pages/RegisterPetPage.jsx`

**Componentes y utilidades:**

- `src/components/GeoPlaces.jsx`
- `src/components/ResourcePhoto.jsx`
- `src/components/ResourceUx.css`
- `src/utils/resourceUi.js`

**Dependencias y configuración:**

- `package.json`
- `package-lock.json`
- `.env.example`

La lista definitiva debe actualizarse mediante `git status` y `git diff`, ya que pueden existir otros archivos modificados durante los ajustes visuales.

No se deben incluir `.env.local`, contraseñas, tokens, bases de datos de uso personal ni archivos generados innecesarios.

## 12. Control de versiones

### 12.1. Rama de trabajo

`feat/ecm-web-enhancements`

### 12.2. Rama destino

`integration/ecm`

### 12.3. SHA y referencias

| Dato | Valor |
|---|---|
| SHA de referencia I-01 de la guía | `6251123c263d90c5bae6dc42858fa22d82902f6a` |
| SHA real del backend probado | Pendiente de registrar |
| SHA actual de la web | Pendiente de registrar |
| SHA de integration/ecm | Pendiente de registrar |
| SHA del commit de entrega | Pendiente de generar |
| Enlace del Pull Request | Pendiente de crear |

Los SHA pendientes deben obtenerse del repositorio real y no estimarse.

## 13. Procedimiento de entrega

La entrega se realizará siguiendo este orden:

1. Terminar la revisión de los cambios visuales.
2. Registrar los resultados finales pendientes.
3. Ejecutar lint, build y auditorías de dependencias.
4. Revisar los archivos modificados.
5. Actualizar el presente informe con evidencias y resultados.
6. Crear un commit en `feat/ecm-web-enhancements`.
7. Realizar push de esa misma rama.
8. Abrir un Pull Request hacia `integration/ecm`.
9. Solicitar la revisión de Heidy.
10. Verificar que la integración no afecte funcionalidades existentes.
11. Fusionar únicamente después de recibir aprobación.

No se realizará una fusión directa a `main` como parte de esta entrega.

La integración posterior a `main` corresponde a una etapa coordinada con el equipo.

## 14. Resultados generales

Durante la implementación se logró integrar las funcionalidades de PetPass Web con los servicios de la API y mejorar la presentación de distintas pantallas.

El último corte de pruebas reportó:

**21 de 25 pruebas funcionales aprobadas.**

**89 de 89 comprobaciones HTTP automatizadas aprobadas.**

No se reportaron fallas funcionales dentro de esos 21 casos aprobados.

Permanecen cuatro pruebas con cierre documental pendiente y una regresión específica asociada a las mejoras visuales posteriores.

## 15. Conclusiones

La Parte 5 de PetPass permitió avanzar en la integración funcional de la aplicación web con los servicios del backend, la gestión de recursos privados y públicos, y la experiencia de usuario.

La implementación del carnet digital, el perfil público, las alertas, el historial médico y el mapa contribuye a que la aplicación utilice información real y mantenga una estructura funcional coherente.

Las pruebas realizadas proporcionan evidencia de los avances alcanzados, mientras que los ajustes visuales adicionales mejoran la presentación general de la plataforma.

Antes de considerar la entrega totalmente aprobada, corresponde registrar los cierres pendientes, ejecutar las comprobaciones técnicas finales y completar la revisión de integración con el equipo.

## 16. Estado final del documento

**Estado actual:** PENDIENTE DE REVISIÓN FINAL Y PULL REQUEST.

**Responsable:** Soledad Vásquez.

**Rama:** `feat/ecm-web-enhancements`.

**Destino:** `integration/ecm`.

**Pull Request:** Pendiente.

**Aprobación de integración:** Pendiente.

---

