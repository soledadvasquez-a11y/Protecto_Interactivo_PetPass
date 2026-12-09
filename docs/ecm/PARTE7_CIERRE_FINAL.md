# PETPASS LA PAZ — ECM

# Parte 7.6 y 7.7 — QA y cierre final

## 1. Información general

| Campo | Información |
|---|---|
| Proyecto | PetPass La Paz |
| Asignatura | IMU-324 |
| Entrega | ECM |
| Versión | 1.1.0 |
| Responsable de QA y cierre | Soledad Vásquez |
| Fecha | 09/12/2026 |

## 2. Objetivo

Validar la aplicación Android instalada y los
servicios públicos de PetPass ECM, consolidar
las pruebas realizadas por el equipo y preparar
el cierre documental de ambos repositorios.

El cierre se realiza sin modificar el producto
compilado y desplegado.

## 3. Referencias finales

| Componente | Commit evaluado |
|---|---|
| Web/API | 8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f |
| Android | 20004e97b88f79c64c0d009b62a16882d5e6b28c |

Integración web:

- PR #96.
- Referencia de integración: efd6c78.

Integración móvil:

- PR #24 y #25.
- Referencia de integración: 1a2aad6.

## 4. Recuperación e integración final web

La integración ECM incluyó la recuperación
del revert web y la consolidación del producto
final mediante el PR #96.

La guía de cierre establece como referencia
el commit 8b6b69e, incluyendo la comprobación
previa de igualdad de árboles.

Estas comprobaciones corresponden a la
integración reportada por el equipo.

El cierre documental requiere comprobar
nuevamente que los cambios posteriores al
commit evaluado afecten solo documentación
y evidencias autorizadas.

## 5. Despliegue API

- Plataforma: Render.
- Estado reportado por Daniel: LIVE.
- Commit desplegado: 8b6b69e.
- Auto-Deploy: OFF.
- URL base: sin cambios.
- Incidencias reportadas: ninguna.

URL:
https://petpass-la-paz-api.onrender.com

Health:
https://petpass-la-paz-api.onrender.com/api/health

Referencia del despliegue:
https://dashboard.render.com/web/srv-dc70lkd9el5s739t0vmg/deploys/dep-dcbjqirrijhs73frlt10

El enlace al dashboard puede requerir permisos.

## 6. Despliegue web

URL pública:
https://petpass-la-paz-web.onrender.com

El frontend utiliza la API de producción mediante
HTTPS.

QA previo reportado por Heidy: 13/13 PASA.

## 7. Compilación Android

| Campo | Valor |
|---|---|
| Versión | 1.1.0 |
| versionCode | 2 |
| Expo SDK | 58.0.0 |
| Perfil EAS | preview |
| Estado de compilación reportado | finished |
| Build ID | ed2aa827-a97f-4f01-9c6f-5616110582e4 |
| Firma | Remota existente |

Descarga directa:
https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk

Ficha EAS:
https://expo.dev/accounts/heycam/projects/petpass-movil/builds/ed2aa827-a97f-4f01-9c6f-5616110582e4

La APK funciona como aplicación independiente,
sin requerir Expo Go ni Metro.

## 8. Resultados QA consolidados

| Bloque | Responsable | Resultado reportado |
|---|---|---|
| API producción | Daniel | 6/6 |
| Web producción | Heidy | 13/13 |
| Expo Go producción | Heidy | 10/10 |
| Integración I-02 | Heidy | 6/6 |
| APK instalada | Soledad | 17/17 |
| Servicios públicos | Soledad | 5/5 |

Total de QA final de Soledad:
22/22 casos funcionales reportados como PASA.

Los resultados históricos no se suman a la matriz
final como pruebas independientes.

## 9. Evidencias y dispositivos

La matriz oficial se encuentra en PRUEBAS.md.

El detalle de validación Android se documenta
en el repositorio móvil.

Pendientes de consolidación:

- Modelo y versión Android de los dos dispositivos.
- Red y tipo de instalación de cada dispositivo.
- Referencias a las evidencias individuales.
- Detalle HTTP de S05 o registro de su ausencia.

No se incluyen datos sensibles de cuentas,
credenciales, teléfonos personales ni coordenadas.

## 10. Participación ECM

### Soledad Vásquez

- Parte 2: autenticación web, PR #88, #89 y #90.
- Parte 4: recursos backend, PR #92.
- Parte 5: mejoras web, PR #94.
- QA final de APK y servicios públicos.
- Cierre documental de ambos repositorios.

### Heidy

- Parte 1: autenticación backend, PR #87.
- Correcciones de autenticación móvil.
- Cierre Parte 4, PR #93.
- Correcciones web, PR #95.
- Parte 6 móvil, PR #23.
- Integración web ECM, PR #96.
- Preparación móvil y APK, PR #25.
- Despliegue web y QA previo.

### Daniel

- Parte 3: implementación de autenticación móvil,
  referencia a5dc284 y PR #22.
- Despliegue de API ECM.
- QA de API de producción.

Las atribuciones se basan en las referencias
de la guía de cierre y deben verificarse contra
los commits, PR y tablero del equipo.

Los aportes EC4 se conservan en el historial.

## 11. Decisiones técnicas

- Centralizar la lógica de negocio en la API.
- Mantener una base de datos compartida.
- Utilizar sesiones con tokens opacos.
- Aplicar autorización por propiedad.
- Gestionar privacidad mediante consentimientos.
- Utilizar UUID para perfiles públicos.
- Mantener HTTPS para producción.
- Reutilizar el artefacto APK evaluado.
- Separar los cambios documentales del producto.

## 12. Retrospectiva

### Aprendizajes

- La integración requiere contratos consistentes
  entre frontend, móvil y backend.
- Las pruebas sobre Expo Go no sustituyen el QA
  de una APK instalada.
- La privacidad debe comprobarse desde la API
  y no únicamente desde la interfaz.
- Los tags permiten identificar el código
  correspondiente a una versión evaluada.
- La documentación y las evidencias forman parte
  de la calidad del producto.

### Mejoras futuras

- Incorporar almacenamiento persistente.
- Implementar recuperación por correo.
- Mejorar monitorización y copias de seguridad.
- Optimizar el tamaño del bundle web.
- Revisar dependencias móviles en una versión futura.
- Evaluar pruebas automatizadas de integración.

## 13. Limitaciones conocidas

### Producción

SQLite utiliza almacenamiento efímero en el
despliegue actual de Render Free.

Los datos y sesiones pueden perderse al reiniciar
o reemplazar la instancia, incluso después de
periodos de inactividad.

Los datos semilla pueden recrearse con nuevos UUID.

La cuenta Demo no garantiza persistencia permanente.

Puede existir arranque en frío.

### Web

Advertencia de tamaño de bundle, sin impedir
el build reportado.

### Móvil

La auditoría previa reportó 3 vulnerabilidades
moderadas en dependencias transitivas:

Expo -> @expo/fingerprint -> minimatch.

Referencias:

- GHSA-g3hv-75wg-m249.
- GHSA-c859-jr93-m5j4.

No ejecutar npm audit fix --force durante el cierre,
ya que la guía advierte que puede degradar Expo.

La configuración nativa permite HTTP local para
desarrollo. Producción utiliza HTTPS.

### Funcionalidades

- Recuperación por correo sin proveedor implementado.
- Sincronización mediante actualización y reconsulta.
- Sin sincronización en tiempo real.
- Datos ficticios para pruebas y demostración.

## 14. Control de cambios documental

Rama utilizada en ambos repositorios:

docs/ecm-cierre-final

Documentos web:

- README.md.
- PRUEBAS.md.
- docs/ecm/INTEGRACION_I02.md.
- docs/ecm/ARQUITECTURA_ECM.md.
- docs/ecm/PARTE7_CIERRE_FINAL.md.

Documentos móvil:

- README.md.
- docs/ecm/PARTE7_QA_APK_SOLEDAD.md.

No se incluyen modificaciones de código,
dependencias, base de datos ni configuración.

## 15. Tags y Releases

| Repositorio | Tag | SHA objetivo | Estado |
|---|---|---|---|
| Web/API | v1.1.0 | 8b6b69e | Existente, por verificar |
| Android | v1.1.0 | 20004e9 | Sujeto a aprobación y verificación |

Los tags corresponden al producto evaluado,
no al merge documental posterior.

Releases:

- [Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/releases).
- [Android](https://github.com/heycamQC/petpass-movil/releases).

## 16. Checklist de cierre

- [x] Actualización de ambos repositorios.
- [x] Ramas documentales creadas.
- [x] QA funcional APK reportado.
- [x] QA funcional servicios públicos reportado.
- [ ] Evidencias y dispositivos consolidados.
- [ ] Documentación revisada.
- [ ] PR documental web aprobado.
- [ ] PR documental móvil aprobado.
- [ ] Merge documental realizado.
- [ ] Diff posterior al merge verificado.
- [ ] Tag web verificado.
- [ ] Tag Android creado o verificado.
- [ ] Releases publicados.
- [ ] PDF de defensa disponible en repositorio.
- [ ] Entrega final al equipo.

## 17. Conclusión

PetPass ECM cuenta con una aplicación web desplegada,
una API pública HTTPS y una APK Android compilada.

El QA final presentado reporta la aprobación
funcional de los 22 casos evaluados.

La aprobación definitiva queda condicionada
a la consolidación de evidencias, revisión de
Heidy, merge documental y publicación de versiones.

Estado al preparar este documento:
CIERRE DOCUMENTAL EN PROCESO.

## 18. Referencias

- [README](../../README.md).
- [PRUEBAS](../../PRUEBAS.md).
- [Integración I-02](INTEGRACION_I02.md).
- [Arquitectura](ARQUITECTURA_ECM.md).
- [QA APK Soledad](https://github.com/heycamQC/petpass-movil/blob/main/docs/ecm/PARTE7_QA_APK_SOLEDAD.md).
