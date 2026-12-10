# PetPass La Paz — ECM v1.1.0

![Version](https://img.shields.io/badge/version-1.1.0-aaa648)
![Platform](https://img.shields.io/badge/platform-Web%20%7C%20Android-8da7cc)
![Backend](https://img.shields.io/badge/backend-Express%20%7C%20SQLite-43853d)

**Proyecto académico — Taller de Proyectos Interactivos (IMU-324).**

**Versión vigente:** ECM v1.1.0.

ECM corresponde a la etapa interna de mejoras
realizadas después de EC4 para fortalecer el
producto presentado en el Hito 5.

## Acceso a PetPass

- [Abrir PetPass Web](https://petpass-la-paz-web.onrender.com)
- [Release Web/API v1.1.0](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/releases/tag/v1.1.0)
- [Release Android v1.1.0](https://github.com/heycamQC/petpass-movil/releases/tag/v1.1.0)
- [Descargar APK Android v1.1.0](https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk)
- [Consultar estado de la API](https://petpass-la-paz-api.onrender.com/api/health)
- [Repositorio Android](https://github.com/heycamQC/petpass-movil)
- [Matriz oficial de pruebas](PRUEBAS.md)
- [Arquitectura ECM](docs/ecm/ARQUITECTURA_ECM.md)

## 1. Descripción del proyecto

PetPass La Paz es una plataforma interactiva
orientada al cuidado responsable de mascotas y
a la conexión entre tutores, comunidad y
servicios relacionados con el bienestar animal.

El sistema centraliza información de mascotas,
carnets digitales, historial médico, alertas
comunitarias y lugares de interés.

La plataforma está compuesta por una aplicación
web y una aplicación Android conectadas mediante
una API REST y una base de datos compartida.

## 2. Problema y público objetivo

Los tutores de mascotas necesitan organizar
información de sus animales, consultar controles
médicos y disponer de mecanismos de identificación
y comunicación en situaciones de pérdida.

PetPass propone una solución multiplataforma
dirigida principalmente a tutores de mascotas
de La Paz.

El producto constituye un proyecto académico
funcional que debe utilizar datos ficticios
durante las pruebas y demostraciones.

## 3. Funcionalidades vigentes

| Módulo | Funcionalidad |
|---|---|
| Autenticación | Registro de tutores, inicio y cierre de sesión |
| Mascotas | Registro, consulta, edición y gestión de recursos propios |
| Carnet digital | Identificación de mascota mediante QR |
| Web | Impresión y exportación PDF del carnet |
| Android | Exportación PNG, compartición y escaneo QR |
| Perfil público | Consulta mediante identificador UUID |
| Privacidad | Consentimientos y control de información pública |
| Historial médico | Consulta, registro y edición de información médica |
| Alertas | Publicación, consulta, pérdida y resolución |
| Mapa | Lugares de interés, filtros y GPS del dispositivo |
| Integración | Datos compartidos entre Web y Android |
| Seguridad | Autorización basada en la propiedad de recursos |

La sincronización se realiza mediante nuevas
consultas a la API.

No se implementa rastreo de mascotas en tiempo
real ni sincronización permanente por WebSockets.

## 4. Equipo y aportes

### Heidy Quispe

- Diseño e integración de módulos de mascotas e historial.
- Validaciones y persistencia de recursos.
- Sistema visual y funcionalidades especiales móviles.
- EC4: versionado, publicación web y generación APK.
- ECM Parte 1: autenticación backend, PR #87.
- Ajustes complementarios de autenticación.
- Cierre Parte 4, PR #93.
- Correcciones web, PR #95.
- Parte 6 móvil, PR #23.
- Integración ECM web, PR #96.
- Integración y preparación Android, PR #24 y #25.
- Despliegue web, compilación APK y QA previo.

### Daniel Gutierrez

- Perfil público, mapa, alertas y cuenta.
- Implementación inicial de Express y recursos backend.
- Endpoints, datos iniciales y persistencia.
- Componentes reutilizables y CRUD móvil.
- EC4: publicación API, pruebas públicas y versionado.
- ECM Parte 3: autenticación móvil, PR #22.
- Referencia de implementación: a5dc284.
- Despliegue y QA de la API ECM en producción.

### Soledad Vásquez

- Onboarding, Login, Home, Registro Tutor e historial.
- API de alertas e integración HomePage/DigitalCardPage.
- Persistencia SQLite e integridad referencial.
- Navegación móvil, mascotas, carnet, mapa y perfil público.
- EC4: preparación backend, integración móvil y QA APK.
- ECM Parte 2: autenticación web, PR #88, #89 y #90.
- Parte 4: recursos backend, PR #92.
- Parte 5: mejoras funcionales y visuales web, PR #94.
- Parte 7: QA APK y servicios públicos.
- Cierre documental web, PR #97.
- Cierre documental Android, PR #26.
- Correcciones finales de QA y documentación.

### Trazabilidad

- [Pull Requests Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pulls)
- [Pull Requests Android](https://github.com/heycamQC/petpass-movil/pulls)
- [Historial Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/commits/main/)
- [Historial Android](https://github.com/heycamQC/petpass-movil/commits/main/)

Los aportes históricos de EC2, EC3 y EC4
se conservan al final de los README de ambos
repositorios.

La autoría individual se comprueba mediante
commits, Pull Requests y registros del equipo.

Los enlaces específicos del tablero, prototipo
y evidencias UX deben incorporarse cuando el
equipo confirme sus ubicaciones definitivas.

## 5. Tecnologías

| Tecnología | Responsabilidad | Justificación |
|---|---|---|
| React | Interfaz web | Componentes reutilizables |
| Vite | Desarrollo y compilación web | Flujo de desarrollo ágil |
| Node.js 24 | Entorno backend | Compatibilidad con node:sqlite |
| Express | API REST | Centralización de reglas de negocio |
| SQLite | Base de datos | Persistencia adecuada al alcance académico |
| React Native | Aplicación móvil | Reutilización de conocimientos React |
| Expo SDK 58 | Desarrollo móvil | Acceso a funcionalidades nativas |
| SecureStore | Sesión Android | Almacenamiento de sesión móvil |
| EAS Build | Compilación Android | Generación del artefacto APK |
| Render | Publicación | Acceso público HTTPS |
| Git y GitHub | Versionado | Colaboración y trazabilidad |

## 6. Arquitectura ECM

```mermaid
flowchart TD
    W["PetPass Web - React y Vite"]
    M["PetPass Android - React Native y Expo"]
    S["SecureStore"]
    A["API REST Express"]
    D[("SQLite")]
    P["Perfil publico UUID"]

    M --> S
    W -->|HTTPS| A
    M -->|HTTPS| A
    A --> D
    P --> A
```

La API centraliza autenticación, autorización,
propiedad de recursos y privacidad.

Se utilizan sesiones con tokens opacos,
no autenticación basada en JWT.

Las aplicaciones no acceden directamente
a la base SQLite.

El almacenamiento de producción es efímero.

Consultar la [arquitectura ECM completa](docs/ecm/ARQUITECTURA_ECM.md)
y la [integración I-02](docs/ecm/INTEGRACION_I02.md).

## 7. Ejecución local

### Requisitos

- Git.
- Node.js 24.x.
- npm.
- Editor de código.

### Clonar el repositorio

```powershell
git clone https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass.git
cd Protecto_Interactivo_PetPass
```

### Configuración del frontend

Consultar `.env.example` y crear `.env.local`
en la raíz del proyecto:

```dotenv
VITE_API_URL=http://localhost:3000
VITE_WEB_URL=http://localhost:5173
```

Para pruebas desde dispositivos físicos,
utilizar la IPv4 accesible del equipo servidor
en lugar de localhost.

### Terminal 1 — Backend

Desde la raíz del repositorio:

```powershell
cd backend
npm ci
npm run dev
```

API local:

http://localhost:3000

Health:

http://localhost:3000/api/health

Para aislar las pruebas locales puede utilizarse
DB_PATH con una base SQLite separada.

Configurar DEMO_SEED=0 si no se requieren datos
semilla, según la configuración del proyecto.

### Terminal 2 — Frontend

Desde la raíz:

```powershell
npm ci
npm run dev
```

Web local:

http://localhost:5173

Para permitir acceso desde la red local:

```powershell
npm run dev -- --host 0.0.0.0
```

### Terminal 3 — Android para desarrollo

Desde el repositorio móvil independiente:

```powershell
npm ci
npx expo start --clear
```

Configurar previamente `.env.local` a partir de
`.env.example`, utilizando las URLs locales o
públicas correspondientes.

Consultar el [README móvil](https://github.com/heycamQC/petpass-movil/blob/main/README.md).

Estos comandos corresponden al desarrollo.

La APK oficial ya compilada no necesita Metro,
Expo Go ni servidores locales.

No modificar las variables de producción,
publicar secretos ni utilizar la base de
producción para desarrollo local.

## 8. Servicios públicos

| Servicio | Dirección |
|---|---|
| Web | https://petpass-la-paz-web.onrender.com |
| API | https://petpass-la-paz-api.onrender.com |
| Health | https://petpass-la-paz-api.onrender.com/api/health |
| Android | [Repositorio móvil](https://github.com/heycamQC/petpass-movil) |
| APK | [Descargar v1.1.0](https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk) |
| EAS | [Compilación oficial](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/ed2aa827-a97f-4f01-9c6f-5616110582e4) |

Los servicios de producción utilizan HTTPS.

La contraseña de la cuenta Demo se solicita
al equipo por un medio privado.

## 9. Instalar la APK Android

1. Descargar la APK oficial v1.1.0.
2. Instalar el artefacto en un dispositivo Android.
3. Comprobar que la versión instalada sea 1.1.0.
4. Abrir PetPass e iniciar sesión.
5. Conceder permisos de cámara y ubicación únicamente
   cuando la funcionalidad los requiera.

En caso de error de instalación, firma o
compatibilidad, consultar al equipo responsable.

La aplicación funciona de forma independiente
mediante Wi-Fi o datos móviles.

## 10. Calidad y versionado

### Producto ECM

| Componente | Referencia |
|---|---|
| Versión | v1.1.0 |
| Web/API SHA | 8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f |
| Android SHA | 20004e97b88f79c64c0d009b62a16882d5e6b28c |
| Android versionCode | 2 |
| Expo SDK | 58 |
| EAS Build | ed2aa827-a97f-4f01-9c6f-5616110582e4 |
| Tag web | v1.1.0 verificado en remoto |
| Tag Android | v1.1.0 verificado en remoto |

Los tags identifican el código desplegado o
compilado, no los commits documentales posteriores.

### QA final

Fecha: 09/12/2026.

| Bloque | PASA | FALLA | PARCIAL | Total |
|---|---:|---:|---:|---:|
| APK Android | 17 | 0 | 0 | 17 |
| Servicios públicos | 5 | 0 | 0 | 5 |
| Total | 22 | 0 | 0 | 22 |

Dispositivos evaluados:

- Samsung Galaxy A56 5G, Android 16, Wi-Fi y datos móviles.
- HONOR BRP-NX3, Android 16, Wi-Fi.

Ambos utilizaron instalaciones nuevas de
la APK v1.1.0.

A17: PASA, con B1-B7 reportadas satisfactorias.

S05: las comprobaciones visuales, de lectura HTTP
y de permisos resultaron satisfactorias.

La API devolvió HTTP 200 para la consulta propia
y HTTP 404 para la consulta privada ajena.
La alerta pública permaneció visible con
canEdit=false para la otra cuenta.

En la ejecución inicial de Soledad no se ejecutó una escritura HTTP ajena mediante PUT. La validación complementaria posterior sí la comprobó.

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

### Resultados históricos

- Parte 4: 94 comprobaciones satisfactorias.
- Parte 5: 48/49 PASA; GPS revalidado posteriormente en HTTPS.
- Parte 6: 80 comprobaciones satisfactorias; matriz de
  10 casos completos y 16 parciales al corte.
- I-02 local: 6/6.
- API producción, Daniel: 6/6.
- Web producción, Heidy: 13/13.
- Expo Go producción, Heidy: 10/10.

Estos resultados no se suman a los 22 casos
de la matriz final de Soledad.

### Documentación ECM

- [PRUEBAS.md](PRUEBAS.md).
- [Parte 1 — Backend Auth](docs/ecm/PARTE1_BACKEND_AUTH.md).
- [Parte 2 — Web Auth](docs/ecm/PARTE2_WEB_AUTH.md).
- [Parte 4 — Recursos backend](docs/ecm/PARTE4_BACKEND_RESOURCES.md).
- [Parte 5 — Mejoras web](docs/ecm/PARTE5_WEB_ENHANCEMENTS.md).
- [Integración I-02](docs/ecm/INTEGRACION_I02.md).
- [Arquitectura ECM](docs/ecm/ARQUITECTURA_ECM.md).
- [Cierre final ECM](docs/ecm/PARTE7_CIERRE_FINAL.md).
- [QA APK Android](https://github.com/heycamQC/petpass-movil/blob/main/docs/ecm/PARTE7_QA_APK_SOLEDAD.md).

### Versiones y contribuciones

- [Tags Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/tags).
- [Tags Android](https://github.com/heycamQC/petpass-movil/tags).
- [Releases Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/releases).
- [Releases Android](https://github.com/heycamQC/petpass-movil/releases).

PR documentales iniciales integrados:

- Web: #97.
- Android: #26.

Correcciones de Soledad integradas: [Web #98](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/98) (`98329dc7fa95dcd108e1d19820785e027134fdc1`), [Android #27](https://github.com/heycamQC/petpass-movil/pull/27) (`3835d82973b74924884b8ac8d09e1828682a8423`). Ambas comparaciones contra los commits de producto muestran exclusivamente documentación.

Las dos Releases v1.1.0 fueron publicadas según confirmación de la responsable del cierre el 10/12/2026. Los tags se verificaron mediante Git remoto. La apertura de las Releases y la descarga del adjunto APK quedan como comprobación final por el equipo; no se acredita aquí una descarga independiente.

## 11. Limitaciones conocidas

- SQLite utiliza almacenamiento efímero en Render Free.
- Los datos, sesiones y UUID pueden perderse por
  reemplazo o reinicio de la instancia.
- Render puede presentar arranques en frío.
- La recuperación por correo no dispone de proveedor.
- La sincronización ocurre mediante reconsulta.
- El build web presenta una advertencia de bundle
  superior a 500 kB, sin impedir su compilación.
- La auditoría móvil previa reportó tres
  vulnerabilidades moderadas transitivas de Expo.
- Android permite HTTP local para desarrollo;
  la producción utiliza HTTPS.
- No se garantiza persistencia permanente ni
  se afirma cifrado integral de SQLite.
- Utilizar datos ficticios para demostraciones.

No ejecutar npm audit fix --force ni alterar
dependencias durante el cierre documental.

## 12. Estado del cierre

El producto ECM está publicado y versionado. Los PR de Soledad #97 y #98 (web/API) y #26 y #27 (Android) están integrados; las comparaciones Git contra los commits de producto confirmaron únicamente cambios documentales. El QA final consolidado registra 22 PASA, 0 FALLA y 0 PARCIAL en la matriz final (17/17 APK reportadas y 5/5 servicios públicos).

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

Las dos Releases v1.1.0 fueron publicadas según confirmación de la responsable del cierre el 10/12/2026. Los tags se verificaron mediante Git remoto. La apertura de las Releases y la descarga del adjunto APK quedan como comprobación final por el equipo; no se acredita aquí una descarga independiente.

El cierre técnico documental queda listo para aceptación del equipo después de integrar este último ajuste y comprobar los enlaces. El PDF de las diapositivas, el ensayo y la defensa pertenecen al Hito 5; no constituyen una nueva fase de desarrollo ECM.

No se requiere modificar código, desplegar Render ni recompilar la APK. La incidencia de persistencia observada el 10/12 permanece documentada en PRUEBAS.md; no se garantiza persistencia durable.

---

# Archivo histórico del proyecto — EC2, EC3 y EC4

La documentación siguiente se conserva como
evidencia del desarrollo académico anterior.

Las referencias a versiones antiguas, autenticación
demostrativa, APK, configuraciones y resultados
corresponden a sus respectivas etapas históricas.

No representan el estado vigente de ECM v1.1.0.

Para instalar o evaluar el producto actual,
utilizar exclusivamente las instrucciones y los
enlaces del bloque ECM situado al comienzo.

---

## Antecedente histórico — PetPass La Paz (EC4)
---
PetPass La Paz es un proyecto académico de desarrollo web y móvil orientado al cuidado y la gestión de mascotas. Permite registrar y administrar mascotas, consultar carnets digitales e historiales médicos, publicar alertas comunitarias y explorar lugares relacionados con el bienestar animal.

La plataforma está compuesta por una aplicación web desarrollada con React + Vite, una aplicación móvil Android desarrollada con React Native + Expo y una API REST construida con Node.js + Express.

Ambas aplicaciones consumen los mismos servicios de la API y comparten los datos almacenados en SQLite, permitiendo que las operaciones realizadas desde el móvil se reflejen también en la web al actualizar la información.

Durante EC4 — Despliegue y calidad, PetPass Web y su API fueron publicados en Render, mientras que la aplicación móvil se distribuyó mediante una APK Android independiente, con identidad visual propia y conexión a los servicios públicos.

En la etapa EC4, el sistema constituía un prototipo funcional de demostración académica con datos ficticios, sin autenticación real y sin garantía de persistencia permanente de SQLite en el alojamiento gratuito de Render. Esta descripción histórica no corresponde a ECM.

---

## EC4 — Sistema público y APK Android

- **Web publicada:** https://petpass-la-paz-web.onrender.com
- **API publicada:** https://petpass-la-paz-api.onrender.com
- **Health:** https://petpass-la-paz-api.onrender.com/api/health
- **APK Android de PetPass (definitiva):** https://expo.dev/artifacts/eas/exCJhlNOwudPjc9e40rz6LlNq1Poe0eixtc2B3PMW-M.apk

### Instalar la APK
1. Abrir el enlace definitivo de EAS Build en un teléfono o tablet Android: `https://expo.dev/artifacts/eas/exCJhlNOwudPjc9e40rz6LlNq1Poe0eixtc2B3PMW-M.apk`.
2. Descargar el archivo `.apk` correspondiente a la versión aprobada.
3. Autorizar la instalación desde fuentes desconocidas si Android lo solicita.
4. Instalar y abrir **PetPass La Paz** desde su ícono propio.
5. Desactivar Wi-Fi residencial y probar desde datos móviles; no requiere Expo Go ni servidor local.

- **Pruebas funcionales EC4:** consultar [`PRUEBAS.md`](PRUEBAS.md) (Sección 10).

### Versiones oficiales de EC4

| Entregable | Versión | Evidencia |
|---|---|---|
| Web/API — versión inicial | `v1.0` | [Tags Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/tags) |
| Web/API — cierre público | `v1.0.1` | [Tags Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/tags) |
| Mobile — APK definitiva | `v1.0.0` | [Tags Mobile](https://github.com/heycamQC/petpass-movil/tags) |

La APK definitiva fue generada desde el commit móvil
`6f786de608e3f8b0782533f8ea76e003ef229f28`,
con Build ID `4d17b998-27ee-4466-bf6c-feb1e1137ee4`.

Las actualizaciones posteriores de documentación en
`main` no requieren modificar estos tags ni recompilar
la APK.

### Evidencias principales de EC4

- [Pruebas funcionales oficiales — 12 casos](PRUEBAS.md).
- [Publicación de API en Render](docs/ec4/PARTE3_API_RENDER.md).
- [Publicación de Web en Render](docs/ec4/PARTE4_WEB_RENDER.md).
- [Cierre Web/API de Daniel](docs/ec4/PARTE7_CIERRE_WEB_API_DANIEL.md).
- [QA de la APK definitiva](https://github.com/heycamQC/petpass-movil/blob/main/docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md).


- **Limitaciones:** API demostrativa sin autenticación real (usar solo datos ficticios); SQLite efímera en Render Free y posible arranque en frío tras inactividad.



## Cómo ejecutar

### Requisitos

- Node.js **24.x**, versión configurada para el backend
  y utilizada en el despliegue de EC4.
- npm.
- Git.

SQLite se utiliza mediante `node:sqlite`, por lo que no es necesario instalar un paquete SQLite adicional.

### 1. Instalar las dependencias del frontend

Desde la raíz del proyecto:

```powershell
npm install
```

### 2. Instalar las dependencias del backend

```powershell
cd backend
npm install
```

Luego volver a la raíz:

```powershell
cd ..
```

### 3. Encender el backend

En una primera terminal:

```powershell
cd backend
npm run dev
```

El servidor Express estará disponible normalmente en:

```text
http://localhost:3000
```

Puede comprobarse mediante:

```text
http://localhost:3000/api/health
```

Respuesta esperada:

```json
{
  "status": "ok"
}
```

### 4. Encender el frontend

En una segunda terminal, desde la raíz del proyecto:

```powershell
npm run dev
```

Vite mostrará la dirección local de la aplicación, normalmente:

```text
http://localhost:5173
```

### Base de datos

La base de datos:

```text
backend/petpass.db
```

se crea automáticamente cuando se inicia el backend por primera vez.

Si las tablas están vacías, el proyecto carga los datos iniciales de demostración desde:

```text
backend/src/data
```

Los archivos `.db` están excluidos de Git mediante `.gitignore`.

---

## Tecnologías

### Frontend

- React
- Vite
- React Router
- CSS
- Fetch API

### Backend

- Node.js
- Express
- API REST

### Base de datos

- SQLite mediante `node:sqlite`

### Desarrollo y organización

- Git
- GitHub
- Pull Requests
- Ramas por funcionalidad

---

## Arquitectura general

```text
Frontend React
     ↓
fetch('/api/...')
     ↓
Proxy de Vite
     ↓
Express
     ↓
Rutas
     ↓
Controladores
     ↓
SQLite
```

Durante el desarrollo, el frontend se ejecuta normalmente en el puerto `5173` y el backend en el puerto `3000`.

El proxy configurado en Vite redirige las solicitudes que comienzan con:

```text
/api
```

hacia el backend de Express.

Esto permite realizar solicitudes desde React utilizando rutas relativas como:

```js
fetch('/api/mascotas')
```

sin escribir directamente la dirección del servidor backend en cada página.

---

### Arquitectura en producción — EC4

El proxy de Vite descrito anteriormente corresponde
al entorno de desarrollo local.

En la versión pública de EC4, PetPass Web se encuentra
desplegada como Static Site en Render y consume
directamente la API Express publicada mediante HTTPS.

La URL pública del backend se configura durante la
compilación utilizando:

`VITE_API_URL=https://petpass-la-paz-api.onrender.com`

La función `apiFetch` de `src/utils/apiFetch.js` utiliza
esta variable para construir las solicitudes a la API.

De esta manera, la Web publicada no depende del proxy
local de Vite ni de mantener una computadora encendida.

## Flujo principal

El flujo principal de PetPass permite registrar una mascota, consultar su información y acceder a diferentes herramientas relacionadas con su cuidado.

```text
HomePage
   ↓
Mis Mascotas
   ↓
Seleccionar mascota
   ↓
Detalle de mascota
   ├── Editar mascota
   ├── Carnet digital
   └── Historial médico
```

La creación de una nueva mascota sigue este flujo:

```text
RegisterPetPage
      ↓
POST /api/mascotas
      ↓
Express
      ↓
SQLite
      ↓
PetsPage
      ↓
GET /api/mascotas
```

Una mascota creada desde el formulario queda almacenada
en SQLite y puede consultarse nuevamente desde la API.

En el entorno local, el registro permanece después de
reiniciar Express mientras se conserve el archivo
`backend/petpass.db`.

En Render Free, el almacenamiento del servicio es
efímero, por lo que no se garantiza que los registros
creados o modificados sobrevivan a una suspensión,
reinicio o nuevo despliegue.
PetPass también incluye módulos complementarios:

```text
HomePage
   ├── Mascotas
   ├── Historial médico
   ├── Alertas comunitarias
   └── Mapa de lugares
```

---

## Funcionalidades principales

### Mascotas

Permite:

- listar mascotas;
- consultar una mascota por id;
- registrar una mascota;
- editar sus datos;
- cambiar su estado;
- eliminar una mascota;
- acceder a su carnet digital;
- acceder a su historial médico.

### Historial médico

Permite consultar los registros médicos correspondientes a una mascota.

Los registros pueden clasificarse como:

```text
vaccine
deworming
consultation
```

También pueden crearse y editarse desde la aplicación.

### Alertas comunitarias

PetPass permite trabajar con alertas de:

```text
lost
adoption
emergency
```

Las alertas pueden filtrarse por tipo y zona.

También pueden publicarse desde la interfaz y cambiar su estado entre:

```text
active
resolved
```

Cuando una alerta `lost` activa está vinculada a una mascota registrada, PetPass mantiene sincronizado el estado de la mascota.

### Mapa de lugares

Permite consultar lugares relacionados con el cuidado animal.

La interfaz incluye:

- búsqueda;
- filtros por categoría;
- marcadores;
- selección de lugares;
- información detallada del lugar seleccionado.

---

## API REST

La API utiliza el prefijo:

```text
/api
```

### Estado del servidor

```text
GET /api/health
```

Comprueba que la API esté encendida.

### Mascotas

```text
GET    /api/mascotas
GET    /api/mascotas/:id
POST   /api/mascotas
PUT    /api/mascotas/:id
DELETE /api/mascotas/:id
```

`GET /api/mascotas` acepta el filtro:

```text
?especie=
```

### Historial médico

```text
GET  /api/mascotas/:petId/historial
GET  /api/historial/:id
POST /api/mascotas/:petId/historial
PUT  /api/historial/:id
```

El historial de una mascota también puede filtrarse mediante:

```text
?type=
```

### Lugares

```text
GET /api/lugares
GET /api/lugares/:id
```

El listado acepta:

```text
?category=
?q=
```

### Alertas

```text
GET  /api/alertas
GET  /api/alertas/:id
POST /api/alertas
PUT  /api/alertas/:id
```

El listado puede filtrarse mediante:

```text
?type=
?zone=
```

---

## Validaciones de la API

La API utiliza respuestas HTTP para diferenciar distintos tipos de resultados.

### 200

Solicitud realizada correctamente.

### 201

Recurso creado correctamente.

Por ejemplo:

```text
POST /api/mascotas
POST /api/alertas
```

### 204

Operación completada correctamente sin contenido de respuesta.

Por ejemplo, al eliminar una mascota.

### 400

Se utiliza cuando los datos recibidos no son válidos.

Ejemplos:

```text
El id debe ser un número
Especie no válida
Tipo de alerta no válido
Zona no válida
La descripción es obligatoria
```

### 404

Se utiliza cuando el recurso solicitado no existe.

Ejemplos:

```text
Mascota no encontrada
Registro médico no encontrado
Lugar no encontrado
Alerta no encontrada
Ruta no encontrada
```

---

## Base de datos

PetPass utiliza SQLite para almacenar los datos de
mascotas, historiales médicos, lugares y alertas.

Durante el desarrollo local, SQLite conserva los datos
en un archivo de base de datos. En el despliegue público
de Render Free, esta persistencia está limitada por
el almacenamiento efímero del servidor.

La base contiene cuatro tablas principales, correspondientes a las listas de datos documentadas en M5:

```text
pets
medical_records
places
alerts
```

### `pets`

Almacena la información principal de las mascotas:

```text
id
name
photo
species
breed
age
weight
sex
color
birthDate
status
```

### `medical_records`

Almacena los registros médicos asociados a una mascota:

```text
id
petId
type
title
date
nextDate
place
description
```

`petId` referencia a:

```text
pets(id)
```

Si se elimina una mascota, sus registros médicos asociados se eliminan mediante:

```text
ON DELETE CASCADE
```

### `places`

Almacena los lugares mostrados en el mapa:

```text
id
category
type
name
address
schedule
description
photo
position
latitude
longitude
verified
```

El campo `position` se almacena en formato JSON.

### `alerts`

Almacena las alertas comunitarias:

```text
id
type
petId
petName
photo
zone
location
date
description
contact
status
```

Cuando una alerta está asociada a una mascota, `petId` referencia a:

```text
pets(id)
```

Si la mascota es eliminada, la alerta puede conservarse y su relación pasa a:

```text
petId = NULL
```

mediante:

```text
ON DELETE SET NULL
```

---

## Persistencia

Los controladores trabajan directamente con SQLite mediante operaciones SQL.

Las operaciones principales son:

```text
GET     → SELECT
POST    → INSERT
PUT     → UPDATE
DELETE  → DELETE
```

Por ejemplo, al registrar una mascota:

```text
Formulario React
      ↓
POST /api/mascotas
      ↓
INSERT INTO pets
      ↓
SQLite
```

En el entorno de desarrollo local, después de reiniciar
Express y volver a consultar:

```text
GET /api/mascotas
```

el registro continúa disponible siempre que se
conserve el archivo SQLite correspondiente, porque
los datos ya no dependen únicamente de arreglos
en memoria.
Esta comprobación corresponde al entorno local.
En Render Free no se garantiza que el archivo SQLite
sobreviva a una suspensión, reinicio o despliegue.
---

## Integridad referencial

El proyecto habilita las claves foráneas de SQLite mediante:

```sql
PRAGMA foreign_keys = ON;
```

Después de inicializar y cargar los datos, también se comprueba la integridad mediante:

```sql
PRAGMA foreign_key_check;
```

Esto permite detectar referencias inválidas entre las tablas.

Las relaciones principales son:

```text
pets
 ├── medical_records
 │      ON DELETE CASCADE
 │
 └── alerts
        ON DELETE SET NULL
```

---

## Datos de demostración

Los archivos de:

```text
backend/src/data
```

se conservan únicamente como datos iniciales o seeds.

Los controladores no utilizan esos arreglos como almacenamiento principal.

Cuando la base de datos está vacía, los seeds permiten crear un conjunto inicial de datos para probar y presentar la aplicación.

El estado inicial incluye datos de demostración para:

```text
6 mascotas
13 registros médicos
8 lugares
6 alertas
```

---

## Manejo de estados en el frontend

Las páginas que consumen información de la API manejan estados como:

```text
loading
error
saving
```

Esto permite mostrar mensajes al usuario durante las solicitudes.

Por ejemplo:

```text
Cargando...
No se pudo cargar...
Guardando...
```

Si el backend está apagado y una solicitud `fetch` falla, la aplicación muestra un aviso de conexión en lugar de dejar la pantalla sin respuesta.

---

## Organización del proyecto

```text
petpass-la-paz/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   └── App.jsx
│
├── backend/
│   └── src/
│       ├── controllers/
│       ├── data/
│       ├── routes/
│       ├── db.js
│       └── server.js
│
├── README.md
├── package.json
└── vite.config.js
```

---

## Equipo y aportes

| Integrante | Cuenta de GitHub | Páginas y componentes | Endpoints y base de datos |
|---|---|---|---|
| **Heidy Quispe** | `HeidyCQC` · `HeidyCamila` | RegisterPetPage, PetsPage, DigitalCardPage, componentes de mascotas e historial, M5 de mascotas e integración final frontend–backend | Validaciones de API, proxy de Vite, integración CRUD de mascotas, esquema SQLite de `pets`, persistencia de mascotas y reglas de sincronización entre alertas `lost` y estado de mascotas |
| **Daniel Gutierrez** | `dani4773` · `Daniel Gutierrez` | PublicPetProfilePage, MapPage, AlertsPage, AccountPage, componentes compartidos y flujos de mascotas/comunidad | Servidor Express inicial, endpoints de mascotas e historial médico, datos de demostración, esquema SQLite de `alerts` y persistencia de alertas/lugares |
| **Soledad Vasquez** | `soledadvasquez-a11y` | OnboardingPage, LoginPage, HomePage, RegisterTutorPage, historial médico, M5 de comunidad e integración de páginas con la API | API de alertas, integración HomePage/DigitalCardPage, esquema SQLite de `medical_records` y `places`, persistencia del historial médico, integridad referencial y cierre final de SQLite |

### Trabajo colaborativo

El proyecto fue desarrollado mediante ramas de trabajo y Pull Requests integrados progresivamente a `main`.

Durante las diferentes etapas se trabajó en:

- componentes reutilizables;
- páginas del flujo principal;
- documentación M4, M5 y M6;
- estados y condiciones de interfaz;
- API REST;
- validaciones;
- conexión frontend–backend;
- CRUD;
- persistencia SQLite;
- integridad referencial;
- reglas de negocio;
- pruebas de regresión;
- documentación final para el EC2.


### Contribuciones de EC4 — Despliegue y calidad

Durante EC4, el equipo trabajó de manera coordinada en los repositorios Web/API y Mobile para publicar los servicios, generar una APK Android independiente y documentar las pruebas de integración.

| Integrante | Partes EC4 | Responsabilidad principal |
|---|---|---|
| **Heidy** | 1, 4, 6 y 7 | Versionado y pruebas iniciales; publicación Web en Render; compilación, corrección e identidad visual de la APK Android definitiva |
| **Soledad** | 2, 5 y 7 | Preparación del backend para Render; integración Mobile con servicios públicos; regresión funcional del APK definitivo |
| **Daniel** | 3 y 7 | Publicación de la API Express; pruebas públicas Web/API/APK; consolidación de la matriz oficial y versionado final Web/API |

#### Heidy — Versionado, Web y APK Android

- **Parte 1:** preparó el versionado inicial Web/API `v1.0` y las pruebas funcionales correspondientes.
- **Parte 4:** publicó PetPass Web en Render Static Site, adaptó el frontend para utilizar la API pública y verificó rutas y navegación publicadas.
- **Parte 6:** configuró EAS Build, generó las primeras APK y corrigió un fallo de inicio Android relacionado con Room/WorkManager.
- **Parte 7:** incorporó el nombre e ícono oficiales de PetPass, corrigió el recorte del ícono adaptable y generó la APK definitiva, vinculada al tag móvil `v1.0.0`.

**Evidencias:** [Informe de Web en Render](docs/ec4/PARTE4_WEB_RENDER.md), [APK definitiva en Mobile](https://github.com/heycamQC/petpass-movil/blob/main/docs/ec4/PARTE7_APK_DEFINITIVA_HEIDY.md).

#### Soledad — Preparación del backend, integración y QA

- **Parte 2:** preparó el servidor Express para Render, incluyendo el puerto de entorno, Node.js 24.x y verificaciones de las rutas de la API.
- **Parte 5:** integró PetPass Mobile con la API y la Web públicas, incluyendo las URLs utilizadas por los perfiles accesibles mediante QR.
- **Parte 7:** documentó la validación móvil y una regresión final de 20 casos sobre la APK definitiva, con 20 resultados PASA reportados y las limitaciones identificadas.

**Evidencias:** [Preparación del backend](docs/ec4/PARTE2_BACKEND_RENDER.md), [Integración Mobile](https://github.com/heycamQC/petpass-movil/blob/main/docs/ec4/PARTE5_MOVIL_SERVICIOS_PUBLICOS.md), [QA del APK definitivo](https://github.com/heycamQC/petpass-movil/blob/main/docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md).

#### Daniel — API pública, pruebas y cierre Web/API

- **Parte 3:** desplegó la API Express en Render y comprobó `/api/health`, los endpoints principales y las respuestas HTTP 400 y 404.
- **Parte 7:** documentó las comprobaciones de Web y APK, incluida la integración APK → API → Web mediante datos ficticios.
- Consolidó los 12 casos funcionales oficiales de EC4 en `PRUEBAS.md`, con resultados esperados y obtenidos, y documentó la versión Web/API `v1.0.1`.

**Evidencias:** [API publicada en Render](docs/ec4/PARTE3_API_RENDER.md), [Cierre público Web/API](docs/ec4/PARTE7_CIERRE_WEB_API_DANIEL.md), [Matriz de pruebas](PRUEBAS.md).

#### Trazabilidad de contribuciones

Los aportes individuales se encuentran respaldados por los commits y Pull Requests integrados a `main` en ambos repositorios. Las tablas describen responsabilidades, pero no sustituyen el historial Git utilizado para comprobar la autoría individual.

El proyecto conserva sus limitaciones conocidas: autenticación demostrativa, SQLite sin persistencia permanente garantizada en Render Free y funciones de llamada no acreditadas como llamadas reales desde el perfil público web.
---

## Evidencias del EC2

El proyecto permite demostrar:

```text
✓ Arranque del frontend y backend siguiendo este README
✓ Lista → detalle → acción
✓ Creación mediante POST desde la interfaz
✓ Persistencia después de reiniciar la API en entorno local
✓ Modificación mediante PUT
✓ Eliminación mediante DELETE
✓ Respuestas 400 ante datos inválidos
✓ Respuestas 404 ante recursos inexistentes
✓ Manejo visual cuando la API está apagada
✓ Datos almacenados en el archivo SQLite local
✓ Frontend integrado con la API
```

La documentación de estados y datos se encuentra en M5 y la documentación de endpoints en M6.

---

## Estado actual

PetPass La Paz cuenta con un MVP web integrado que conecta:

```text
Interfaz React
      +
Estado y formularios
      +
API Express
      +
SQLite
      +
Persistencia
```

El proyecto está preparado para demostrar el flujo completo de integración requerido en el EC2.
Esta sección conserva el estado alcanzado durante EC2.
El despliegue público, la integración con PetPass Mobile,
la APK Android definitiva y las pruebas adicionales
corresponden a EC4 y están documentados en las secciones
de esta entrega.

## EC4 · Preparación de API para despliegue

La API Express de PetPass permite utilizar un puerto dinámico mediante la variable de entorno `PORT`.

Cuando esta variable no está definida, el servidor utiliza el puerto local `3000`.

### Ejecución con un puerto personalizado

Desde la carpeta `backend`, ejecutar en PowerShell:

```powershell
$env:PORT = '4000'
npm start
```

Para comprobar que la API funciona, acceder a:

http://localhost:4000/api/health

### Regresar al puerto local 3000

Detener el servidor con `Ctrl + C` y ejecutar:

```powershell
Remove-Item Env:PORT -ErrorAction SilentlyContinue
npm start
```

La API volverá a utilizar el puerto `3000`.

### Versión de Node.js

El backend utiliza `node:sqlite`, por lo que se ha configurado Node.js `24.x` en `backend/package.json`.

### Estado del despliegue

La API Express fue preparada y validada localmente durante la Parte 2 de EC4, a cargo de Soledad. Posteriormente, Daniel completó su publicación en Render durante la Parte 3.


**Estado actual:** la API pública de demostración está disponible en `https://petpass-la-paz-api.onrender.com`. El frontend React + Vite también fue publicado correctamente en Render durante la Parte 4 de EC4 y está disponible en `https://petpass-la-paz-web.onrender.com/`.


Las verificaciones de preparación del backend están documentadas en `docs/ec4/PARTE2_BACKEND_RENDER.md`, mientras que las evidencias de despliegue y pruebas de la API pública se encuentran en `docs/ec4/PARTE3_API_RENDER.md`.


## EC4 · API pública de demostración

La API Express de PetPass La Paz está desplegada en Render:

- **URL base:** https://petpass-la-paz-api.onrender.com
- **Estado de la API:** https://petpass-la-paz-api.onrender.com/api/health
- **Repositorio:** rama `main`, carpeta `backend/`.
- **Tecnologías:** Node.js 24, Express y SQLite.

### Limitaciones del alojamiento académico

La base SQLite del plan Free no garantiza persistencia entre
reinicios o despliegues. La API no incluye autenticación real.
Se usa exclusivamente con información ficticia de demostración;
no es un servicio apto para datos personales de producción.

Para los resultados y comprobaciones de EC4 consultar:
`docs/ec4/PARTE3_API_RENDER.md`.


## EC4 · Web pública de PetPass La Paz

El frontend React + Vite de PetPass La Paz fue publicado durante la Parte 4 de EC4 mediante Render Static Site.

### Enlaces públicos

- **PetPass Web:** https://petpass-la-paz-web.onrender.com/
- **API pública:** https://petpass-la-paz-api.onrender.com
- **Perfil público de prueba (Toby):** https://petpass-la-paz-web.onrender.com/mascotas/1/perfil-publico

### Configuración del despliegue

- **Servicio:** Render Static Site.
- **Rama:** `main`.
- **Build Command:** `npm ci && npm run build`.
- **Publish Directory:** `dist`.
- **Variable de entorno:** `VITE_API_URL=https://petpass-la-paz-api.onrender.com`.
- **Regla de React Router:** Rewrite de `/*` hacia `/index.html`.
- **Pull Request de implementación:** #79.
- **Commit desplegado:** `f340f33`.

### Pruebas realizadas

- Compilación Vite exitosa con 92 módulos transformados.
- Conexión HTTPS entre el frontend y la API pública.
- Consulta y visualización de mascotas.
- Pruebas de lectura de historial médico, alertas y lugares.
- Apertura del perfil público de Toby desde la web publicada.
- Acceso directo y recarga del perfil desde un celular utilizando datos móviles.

**Resultado:** Parte 4 de EC4 completada.

Las pruebas de escaneo físico de QR y la integración de las URL públicas en React Native + Expo corresponden a las siguientes partes de EC4.

### Documentación

Los cambios implementados, las configuraciones de Render, las evidencias de pruebas y las limitaciones conocidas están documentados en:

`docs/ec4/PARTE4_WEB_RENDER.md`


---

## Hito 5 - Defensa final

Documentación consolidada del proyecto PetPass La Paz,
correspondiente al semestre II-2026.

| Documento | Evidencia |
|---|---|
| Índice de documentación | [Documentación Hito 5](docs/hito5/README.md) |
| Arquitectura técnica | [Arquitectura](docs/hito5/ARQUITECTURA.md) |
| Gestión y evolución del alcance | [Gestión del proyecto](docs/hito5/GESTION_Y_ALCANCE.md) |
| Evolución UX/UI | [Comparativa de interfaces (PDF)](docs/hito5/EVOLUCION_UX_UI.pdf) |
| Contribuciones individuales | [Matriz de contribuciones (PDF)](docs/hito5/CONTRIBUCIONES.pdf) |
| QA, publicación y limitaciones | [Informe consolidado](docs/hito5/QA_PUBLICACION_LIMITACIONES.md) |
| Retrospectiva | [Lecciones aprendidas](docs/hito5/RETROSPECTIVA.md) |

### Diagramas técnicos

- [Arquitectura cliente-servidor](docs/hito5/diagramas/01_arquitectura.png)
- [Modelo de datos SQLite](docs/hito5/diagramas/02_modelo_datos.png)
- [Autenticación y autorización](docs/hito5/diagramas/03_autenticacion.png)
- [Arquitectura de despliegue](docs/hito5/diagramas/04_despliegue.png)

### Gestión y seguimiento

- [GitHub Project - PetPass La Paz](https://github.com/users/heycamQC/projects/1)

El tablero consolida retrospectivamente las actividades
del semestre a partir de las evidencias disponibles.

La documentación corresponde a la versión v1.1.0
del producto web, API y aplicación Android.

### Presentación final - Hito 5

- [Descargar presentación final (PDF)](docs/hito5/PRESENTACION_FINAL.pdf)

Presentación de la defensa final de PetPass La Paz,
Equipo Gatos, semestre II-2026.
