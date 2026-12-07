# ECM — Ajustes complementarios de autenticación y UX web

## 1. Identificación

| Elemento | Detalle |
|---|---|
| Proyecto | PetPass La Paz |
| Fecha | 06/12/2026 |
| Responsable de los ajustes complementarios | Heidy (heycamQC) |
| Implementación original de autenticación web | Soledad |
| Repositorio | `soledadvasquez-a11y/Protecto_Interactivo_PetPass` |
| Rama de trabajo | `fix/ecm-web-auth-ux` |
| Commit base | `e9529e6` (PR #88) |
| Destino previsto | `integration/ecm` |
| Documento original | `docs/ecm/PARTE2_WEB_AUTH.md` (se conserva sin modificaciones) |
| Entorno de validación | Windows 11, navegador local, API Express y SQLite de pruebas; Expo Go Android para las pruebas cruzadas |

## 2. Objetivo y alcance

Complementar la Parte 2 de ECM con mejoras de usabilidad, validación, presentación de los formularios y actualización del perfil, procurando un comportamiento equivalente al de la aplicación móvil. Se conserva la arquitectura React + API Express + SQLite y el mecanismo existente de autenticación mediante token y almacenamiento de sesión web.

La intervención no modifica el backend, las dependencias ni la configuración de publicación. No se pretende implementar sincronización en tiempo real, nuevos servicios de autenticación ni recuperación de contraseña por correo.

## 3. Implementación

### 3.1. Inicio de sesión

- Etiquetas claras y controles de dimensiones consistentes.
- Control para mostrar y ocultar la contraseña sin perder su contenido.
- Validación de campos obligatorios y formato de correo electrónico.
- Presentación visible de errores de autenticación.
- Conservación de la navegación tras iniciar sesión.

### 3.2. Registro de tutor

- Selector de código telefónico con Bolivia (+591) por defecto y otros códigos disponibles.
- Opción para introducir un número internacional de otro país.
- Normalización de teléfonos sin duplicar el prefijo.
- Validación de correo, teléfono y longitud y coincidencia de contraseñas.
- Controles de visibilidad independientes para contraseña y confirmación.
- Presentación de errores por correo duplicado y otros errores de la API.

### 3.3. Mi Cuenta

- Organización de datos personales, privacidad y seguridad.
- Correo presentado como campo de solo lectura.
- Selector de zonas de residencia compatible con el móvil y campo de zona personalizada.
- Posibilidad de dejar la zona sin especificar.
- Código telefónico separado del número principal y del contacto de emergencia.
- Contacto de emergencia opcional, que puede eliminarse.
- Mensaje de confirmación próximo al botón de guardado, conservando el comportamiento corregido en el commit `75c2dba`.
- Aviso de cambios sin guardar y opción de descartar y actualizar.
- Conservación de las preferencias de privacidad del tutor.

### 3.4. Sincronización de perfil

- Consulta de los datos del perfil al entrar a Mi Cuenta.
- Actualización manual mediante el botón correspondiente.
- Recuperación de los cambios guardados desde el móvil sin presionar F5.
- Actualización del nombre que muestra Home a partir del perfil recuperado.
- Protección del borrador frente a actualizaciones del perfil.
- Manejo de errores temporales de conexión sin cerrar la sesión por ese solo motivo.

El flujo utiliza `PUT /api/auth/me` para guardar el perfil y `GET /api/auth/me` para recuperarlo. Ambos clientes comparten la misma API y base de datos. La actualización ocurre al consultar los datos; no se utiliza comunicación en tiempo real.

### 3.5. Seguridad y recuperación de acceso

- Validación de los campos de cambio de contraseña y controles de visibilidad independientes.
- Conservación de la revocación de sesiones mediante la API al cambiar la contraseña.
- Detección de una sesión revocada cuando el otro cliente vuelve a consultar un endpoint protegido.
- Aviso explícito sobre la falta de servicio de recuperación de contraseña por correo.

### 3.6. Home y diseño adaptable

- Corrección de la superposición de la huella decorativa mediante estilos.
- Conservación de la identidad visual de PetPass.
- Revisión del formulario de acceso, registro, perfil, Home y navegación en tamaños de computadora, tablet y celular mediante la simulación del navegador.

## 4. Archivos afectados

| Archivo | Tipo | Propósito |
|---|---|---|
| `src/auth/AuthProvider.jsx` | Modificado | Consulta y actualización del perfil |
| `src/pages/AccountPage.jsx` | Modificado | Datos personales, privacidad, seguridad y confirmaciones |
| `src/pages/ForgotPasswordPage.jsx` | Modificado | Validaciones y aviso de recuperación no disponible |
| `src/pages/HomePage.css` | Modificado | Corrección visual de la huella |
| `src/pages/LoginPage.jsx` | Modificado | Formularios de acceso y validaciones |
| `src/pages/RegisterTutorPage.jsx` | Modificado | Registro, teléfono y contraseñas |
| `src/components/AuthFields.css` | Nuevo | Estilos de los controles reutilizables |
| `src/components/AuthFields.jsx` | Nuevo | Controles reutilizables de autenticación |
| `src/pages/AccountAuthUx.css` | Nuevo | Estilos complementarios de Mi Cuenta |
| `src/utils/authForms.js` | Nuevo | Validaciones y normalización de formularios |

Resumen previo a añadir este documento: seis archivos modificados, cuatro nuevos y ninguno eliminado. Se conservaron `src/pages/AccountPage.css`, `package.json`, `package-lock.json`, el backend y la configuración de despliegue revisada.

Este documento es un archivo adicional de evidencia; el commit previsto incluye once archivos en total.

## 5. Observaciones y resultados

| Observación | Corrección o comprobación | Estado reportado |
|---|---|---|
| OBS-M01B: el perfil web requería F5 para reflejar cambios del móvil | Consulta al entrar a Mi Cuenta y actualización manual | Resuelta |
| Huella decorativa superpuesta en Home | Ajuste de estilos en `HomePage.css` | Resuelta |
| Confirmación de guardado web del commit `75c2dba` | Se conserva la confirmación próxima al botón | Verificada |
| M-11 de la Parte 3: revocación de sesión móvil tras cambiar contraseña en web | Prueba cruzada WEB-G sobre la misma API | Satisfactoria; registro formal I-01 pendiente |

No se reportaron nuevos errores que requirieran cambios adicionales de código durante los nueve bloques de pruebas web.

## 6. Verificaciones manuales

| Bloque | Alcance | Verificaciones | Satisfactorias reportadas | Estado |
|---|---|---:|---:|---|
| WEB-A | Login, contraseña y validaciones | 12 | 12 | PASA |
| WEB-B | Registro y selector de país | 13 | 13 | PASA |
| WEB-C | Mi Cuenta y organización visual | 13 | 13 | PASA |
| WEB-D | Zonas, teléfono y contacto de emergencia | 12 | 12 | PASA |
| WEB-E | Guardado, confirmaciones y privacidad | 9 | 9 | PASA |
| WEB-F | Sincronización móvil hacia web sin F5 | 9 | 9 | PASA |
| WEB-G | Cambio de contraseña y sesiones | 12 | 12 | PASA |
| WEB-H | Home, huella y diseño responsive | 12 | 12 | PASA |
| WEB-I | Regresión general y conectividad | 15 | 15 | PASA |
| **Total** | | **107** | **107** | **PASA** |

### Evidencia y alcance de los resultados

- Los resultados son confirmaciones manuales reportadas por la responsable durante las pruebas guiadas de la Guía 02. No representan 107 pruebas automatizadas independientes ni una auditoría externa.
- WEB-F incluye el acceso móvil con una cuenta registrada en la web, guardado desde móvil y recuperación de nombre, zona, teléfono y consentimientos en la web sin F5.
- WEB-G incluye cambio de contraseña desde web, revocación de sesión móvil al consultar la API, rechazo de la contraseña anterior y acceso con la nueva.
- WEB-H incluye revisión de tamaños propuestos de 1440 × 900, 768 × 1024 y 390 × 844 mediante el navegador. La responsable confirmó el bloque; no se adjuntan capturas individuales en este documento.
- WEB-I incluye persistencia de sesión tras F5, recuperación ante pérdida de conexión, navegación, mapa, cierre de sesión y restricciones de recursos previstas en esta etapa.
- El móvil se encontraba integrado mediante PR #22, commit `1485cf0`, al realizar las pruebas cruzadas. La integración formal conjunta I-01 sigue pendiente.
- La Guía 01 registró 91 verificaciones manuales satisfactorias; junto con las 107 de esta guía suman 198 verificaciones reportadas, con posibles comprobaciones equivalentes entre plataformas.

## 7. Validación técnica

### 7.1. Validación inicial registrada

Comandos:

```sh
node -v
npm -v
npm run lint
npm run build
```

| Verificación | Resultado observado |
|---|---|
| Node.js | v24.20.0 |
| npm | 12.2.0 |
| ESLint | Sin errores reportados |
| Vite | v8.3.4 |
| Compilación de producción | Exitosa |
| Módulos transformados | 99 |
| Tiempo de compilación | 489 ms |
| Bundle JavaScript | 343,97 kB (gzip: 104,62 kB) |
| CSS | 71,81 kB (gzip: 12,06 kB) |
| `GET /api/health` | `status: ok` |
| `GET /api/auth/me` sin token | HTTP 401 esperado |

### 7.2. Auditoría posterior a las pruebas manuales

- `git status --short`: seis archivos modificados y cuatro nuevos, según la lista prevista.
- `git diff --stat`: 204 inserciones y 456 eliminaciones en los seis archivos existentes (no incluye los cuatro archivos todavía sin seguimiento).
- `git diff --check`: sin errores de espacios reportados; advertencias LF/CRLF propias de Windows.
- `git ls-files --others --exclude-standard`: únicamente los cuatro archivos nuevos previstos, antes de incorporar esta documentación.
- `git diff --stat 09b05ac origin/main`: salida vacía; el contenido de `main` coincide con la base EC4 comprobada.
- No se reportaron cambios adicionales en los archivos de código después de la validación inicial.

**Repetición final de lint y build:** satisfactoria. ESLint finalizó sin errores y la compilación definitiva de producción terminó correctamente en 296 ms.

## 8. Control de versiones

Se creó el respaldo local `ECM_WEB_PRE_AUTH_UX.zip` antes de aplicar las correcciones (4.629.734 bytes reportados).

Se verificó la compatibilidad entre la fuente original de Soledad (`624e787`) y la versión integrada (`e9529e6`) para los diez archivos previstos. El cambio preexistente de `AccountPage.jsx` correspondía al mensaje de confirmación de guardado; se conservó su comportamiento en las pruebas WEB-E. El archivo `AccountPage.css` original no fue reemplazado.

| Rama | SHA antes del commit de ajustes |
|---|---|
| `main` | `d058098` |
| `integration/ecm` | `e9529e6` |
| `fix/ecm-web-auth-ux` | Rama local creada desde `e9529e6` |

La rama nueva separa los ajustes de la implementación original de Soledad, que ya fue integrada por PR #88. Se preservan sus commits y documentación. El commit complementario y el Pull Request hacia `integration/ecm` están pendientes al elaborar esta evidencia.

## 9. Limitaciones y actividades pendientes

- Los endpoints de mascotas, historial médico y alertas permanecen temporalmente restringidos hasta la Parte 4; la indisponibilidad controlada no equivale a validar su CRUD completo.
- No está habilitado el envío de correo para recuperación de contraseña.
- La actualización del perfil no es en tiempo real.
- La publicación efectiva de los datos autorizados en el perfil público corresponde al bloque de recursos posterior.
- La integración formal I-01, las Partes 4 a 6 y la publicación final permanecen pendientes.
- Las pruebas fueron locales; aún no se validan la API y la web publicadas ni la APK definitiva con datos móviles.
- No se han realizado cambios directos en `main` ni nuevas publicaciones como parte de esta intervención.

## 10. Conclusión

Las correcciones complementarias de la Guía 02 mantienen la arquitectura existente y mejoran la coherencia entre la web y el móvil. Se reportaron 107 de 107 verificaciones manuales satisfactorias y dos compilaciones de producción exitosas (489 ms y 296 ms). La auditoría posterior confirma el alcance esperado de los cambios y la conservación del contenido EC4 en `main`.

La validación técnica definitiva y la incorporación de este documento se completaron correctamente. Queda pendiente comprobar los archivos preparados, crear el commit con la autoría correspondiente y fusionar el Pull Request hacia `integration/ecm` conservando el historial. La integración formal I-01 y la publicación definitiva se realizarán como etapas independientes.
