# PETPASS ECM — Integración I-02

## 1. Objetivo

Documentar la validación de integración funcional
entre la aplicación web, la aplicación móvil y
la API central de PetPass La Paz.

La integración permite compartir recursos de
mascotas entre plataformas, respetando las reglas
de autenticación, propiedad y privacidad.

## 2. Referencias de integración

| Repositorio | Referencia |
|---|---|
| Web/API | efd6c78 |
| Móvil | 1a2aad6 |

Entorno original: integración local.

Responsable de validación original: Heidy.

Resultado original reportado: 6/6 PASA.

## 3. Arquitectura de integración

La aplicación web y la aplicación móvil realizan
solicitudes a una API REST central.

La API controla la autenticación, la autorización
y la gestión de recursos almacenados en SQLite.

La sincronización se produce al actualizar o
consultar nuevamente la información.

## 4. Matriz de integración I-02

| ID | Flujo | Resultado esperado | Resultado reportado |
|---|---|---|---|
| I-02-01 | Historial médico | Información compartida entre plataformas | PASA |
| I-02-02 | Pérdida y resolución | Estado de mascota actualizado según alertas activas | PASA |
| I-02-03 | Privacidad | Consentimientos respetados en perfil público | PASA |
| I-02-04 | Código QR | Acceso al perfil público correspondiente | PASA |
| I-02-05 | Revocación de sesiones | Sesiones revocadas dejan de permitir acceso | PASA |
| I-02-06 | Recuperación de conexión | Reconsulta correcta al recuperar conectividad | PASA |

Resultado histórico: 6/6 PASA.

Los identificadores de esta tabla organizan los
seis flujos reportados en la guía de cierre; no
sustituyen los identificadores originales de
evidencias si estos fueran diferentes.

## 5. Integración final ECM

Referencias finales del producto:

- Web/API:
  8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f
- Android:
  20004e97b88f79c64c0d009b62a16882d5e6b28c

Servicios:

- Web: https://petpass-la-paz-web.onrender.com
- API: https://petpass-la-paz-api.onrender.com

## 6. Regresión de producción

Durante el QA final de Soledad se reportaron
como aprobados los siguientes flujos relacionados:

- A08: escáner QR y perfil público.
- A09: privacidad.
- A11: historial médico.
- A12: pérdida y resolución.
- A14: cruce web/móvil.
- A15: persistencia y cierre de sesión.
- A16: funcionamiento con datos móviles.
- S05: aislamiento entre cuentas, con detalle
  HTTP pendiente de consolidación.

Consultar la matriz oficial para el alcance
y las evidencias de cada caso.

## 7. Decisiones técnicas

- Utilizar una API compartida.
- Controlar la propiedad de recursos desde backend.
- Utilizar sesiones con tokens opacos.
- Almacenar las credenciales de sesión móvil
  mediante SecureStore.
- Exponer perfiles públicos mediante UUID.
- Aplicar los consentimientos configurados.
- Utilizar HTTPS en producción.
- Sincronizar mediante nuevas consultas a la API.

No se implementó sincronización mediante WebSockets.

## 8. Limitaciones

La validación original I-02 corresponde a un
entorno local y no equivale por sí sola a una
validación completa de la APK instalada.

La producción utiliza SQLite con almacenamiento
efímero, por lo que no se garantiza persistencia
permanente ante reemplazos de instancia.

## 9. Conclusión

La integración I-02 fue reportada como aprobada
en sus seis flujos principales.

La validación final ECM complementa esta evidencia
con pruebas de producción sobre web y APK Android.

## 10. Referencias

- [PR de integración web #96](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pull/96).
- [Matriz oficial de pruebas](../../PRUEBAS.md).
- [Arquitectura ECM](ARQUITECTURA_ECM.md).
- [Cierre final ECM](PARTE7_CIERRE_FINAL.md).
- [Repositorio móvil](https://github.com/heycamQC/petpass-movil).
