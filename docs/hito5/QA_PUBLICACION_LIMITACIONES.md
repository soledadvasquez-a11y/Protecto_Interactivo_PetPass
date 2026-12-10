# D06 · Calidad, publicación y límites de PetPass v1.1.0
**Resumen para Hito 5 · 10/12/2026 · Complementa, no sustituye PRUEBAS.md**

## 1. Versión evaluada y distribución
| Componente | Evidencia documentada |
|---|---|
| Web/API | `8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f` · [Release v1.1.0](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/releases/tag/v1.1.0) |
| Android | `20004e97b88f79c64c0d009b62a16882d5e6b28c` · [Release v1.1.0](https://github.com/heycamQC/petpass-movil/releases/tag/v1.1.0) |
| Web | [https://petpass-la-paz-web.onrender.com](https://petpass-la-paz-web.onrender.com) |
| API | [Health](https://petpass-la-paz-api.onrender.com/api/health) |
| APK | [EAS build preview](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/ed2aa827-a97f-4f01-9c6f-5616110582e4) · Android versionCode 2, SDK 58 |

Las referencias corresponden al cierre documentado; no se realizó una prueba nueva de disponibilidad. Los PR finales Web #97–99 y Móvil #26–28 consolidan documentación; no cambian los SHA de producto evaluados según `PRUEBAS.md`. API Render reportada LIVE y Auto-Deploy OFF al cierre; no asumir redespliegue automático actual. La APK preview es instalable directamente en Android, no una publicación en Google Play.

## 2. QA final de producción
Fuente canónica: [PRUEBAS.md](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md), ejecución 09/12/2026 y complemento 10/12. Pruebas manuales, recursos ficticios y comprobaciones HTTP. Resultados reportados por el equipo; algunos casos tienen trazas directas y otros validación funcional reportada, no se equiparan automáticamente.

| Matriz final ECM | PASA | FALLA | PARCIAL |
|---|---:|---:|---:|
| APK A01–A17 | 17 | 0 | 0 |
| Servicios S01–S05 | 5 | 0 | 0 |
| Total | 22 | 0 | 0 |

Dispositivos: Samsung Galaxy A56 5G, Android 16/One UI 8.5 (Wi-Fi y datos móviles); HONOR BRP-NX3, Android 16/MagicOS 10 (Wi-Fi). A17 agrupa siete subcomprobaciones B1–B7. El uso de datos móviles se reportó para el primer dispositivo; no afirmar para ambos.

| Casos | Qué se verificó según matriz | Tipo de evidencia / matiz |
|---|---|---|
| A01–A03 | Instalación, identidad visual y login | APK independiente, reporte funcional |
| A04–A07 | Mascotas, CRUD, fotos y carnet PNG | Reporte funcional |
| A08–A10 | QR, privacidad y contacto/GPS | No acredita llamadas o mensajes efectivamente enviados; rechazo QR no detallado individualmente |
| A11–A14 | Historial, pérdida/resolución, mapa y cruce de datos | Reporte funcional; nueva consulta al API |
| A15–A17 | Sesión, logout, datos móviles y segundo Android | Reporte y capturas de dispositivos |
| S01–S02 | health 200 y mascotas sin token 401 | HTTP registrado |
| S03–S04 | Web, PDF, QR y GPS en HTTPS | Reporte funcional |
| S05 | Aislamiento y autorización | Trazas de PowerShell; complemento 10/10 |

## 3. Caso técnico S05 — autorización
Dos cuentas nuevas QA, recursos ficticios e independientes. Lectura propia 200 / ajena 404; alerta pública visible con `canEdit` verdadero para autor y falso para otra cuenta. PUT de mascota/alerta propias 200, PUT ajeno 404; comparación de recursos antes/después confirmó integridad. Limpieza DELETE 204, GET posterior 404; logout 204 y `/me` posterior 401. Diez subcomprobaciones satisfactorias, incluidas en S05 (no 10 pruebas adicionales). El reporte inicial de Soledad era parcial y fue complementado por Heidy el 10/12 (02:43 local).

## 4. Incidencia y alcance de persistencia
En el primer intento complementario del 10/12, las sesiones QA devolvieron 401 antes del vencimiento, el nuevo login falló, un perfil UUID anterior devolvió 404 y la alerta QA desapareció. Los IDs de las nuevas cuentas cambiaron. Es compatible con reinicialización del archivo SQLite efímero en Render, pero la causa exacta no se confirmó con logs. El segundo intento continuo pasó. No ocultar el primer intento ni prometer persistencia durable. Un caso funcional aprobado no elimina la limitación de infraestructura.

## 5. QA histórico (no sumar matrices)
| Corte | Resultado documentado | Alcance |
|---|---|---|
| EC3 | Matriz QA en CSV | Casos registrados, incluidos no ejecutados; no equivale a 78 aprobados |
| EC4 | 12/12 casos oficiales públicos PASA | Corte previo a ECM |
| EC4 preliminar Expo Go | 24 PASA / 2 limitaciones de código | No sustituye prueba APK instalada |
| ECM parte 4 | 94 comprobaciones satisfactorias | Local |
| ECM parte 5 | 48/49 PASA; GPS revalidado después en HTTPS | Local / producción posterior |
| ECM parte 6 | 80 comprobaciones satisfactorias | 26 casos: 10 completos, 16 parciales al corte |
| ECM I-02 | 6/6 | Integración local |
| ECM final | 22/22 PASA reportados | APK física y servicios publicados |

## 6. Límites y mitigación para la defensa
| Riesgo o fuera de alcance | Qué hacer / qué afirmar |
|---|---|
| Arranque en frío Render | Abrir health antes de demo; no prometer tiempo exacto |
| SQLite efímera | Crear datos ficticios nuevos al iniciar; usar misma cuenta en web y móvil; revalidar sesión si falla; no usar datos reales |
| Red inestable | Comprobar datos móviles y enlace público; tener segundo teléfono, capturas de respaldo; informar si se muestra evidencia no en vivo |
| Recuperación por correo no implementada | No afirmar que se envían correos; cambio de contraseña autenticado sí está disponible |
| Sin push, rastreo en vivo ni realtime | GPS voluntario y nueva consulta REST; no decir sincronización automática continua |
| Contacto externo | Mostrar preparación de llamada/WhatsApp con consentimiento, sin enviar mensajes a personas reales |
| Sin auditoría de seguridad formal | Describir controles y S05, no certificar seguridad total |

## 7. Lista previa a defensa (a ejecutar por equipo)
- [ ] Abrir API health y web pública desde red externa.
- [ ] Instalar/abrir APK definitiva en dos celulares; verificar versión y uno con datos móviles.
- [ ] Login con cuenta ficticia disponible, crear mascota y revisar en otro cliente.
- [ ] Verificar QR público, privacidad, alerta y mapa; comprobar exportación PDF/PNG si se mostrará.
- [ ] Abrir Releases, descargar APK y verificar acceso docente al tablero.
- [ ] Conservar evidencia nueva si hay error; no sobrescribir QA histórico ni recompilar sin necesidad.

Fuentes: [PRUEBAS.md](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md), [cierre ECM](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/PARTE7_CIERRE_FINAL.md), [QA móvil](https://github.com/heycamQC/petpass-movil/blob/main/docs/ecm/PARTE7_QA_APK_SOLEDAD.md), [README móvil](https://github.com/heycamQC/petpass-movil/blob/main/README.md), snapshots finales. Este documento es una síntesis para defensa; la evidencia detallada permanece en los informes originales.
