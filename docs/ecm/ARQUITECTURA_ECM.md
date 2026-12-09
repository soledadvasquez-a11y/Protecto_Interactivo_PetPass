# PetPass La Paz — Arquitectura ECM

## 1. Descripción general

PetPass ECM utiliza una arquitectura cliente-servidor
con dos aplicaciones cliente y una API REST centralizada.

La arquitectura permite compartir información entre
la plataforma web y la aplicación móvil Android.

## 2. Diagrama general

```mermaid
flowchart TD
    T[Tutor de mascota]
    U[Usuario sin sesión]

    T --> W[Web React + Vite]
    T --> M[APK React Native + Expo]

    subgraph CLIENTES[Aplicaciones cliente]
        W
        M
        SEC[SecureStore]
        M --> SEC
    end

    subgraph RENDER[Producción Render]
        A[API REST Express]
        AUTH[Autenticación y autorización]
        D[(SQLite)]
        P[Perfil público UUID]

        A --> AUTH
        A --> D
        P --> A
    end

    W -->|HTTPS JSON| A
    M -->|HTTPS JSON| A

    W -->|QR y enlace| P
    M -->|QR y enlace| P
    U --> P

    AUTH -->|Validación de sesión y propiedad| A
```

## 3. Componentes principales

| Componente | Tecnología | Responsabilidad |
|---|---|---|
| Web | React + Vite | Interfaz de usuario |
| Android | React Native + Expo | Interfaz móvil |
| API | Node.js + Express | Lógica de negocio |
| Base de datos | SQLite | Almacenamiento de recursos |
| Sesiones | Tokens opacos | Autenticación |
| SecureStore | Expo | Almacenamiento móvil de sesión |
| Perfil público | UUID | Identificación pública |
| Render | HTTPS | Despliegue web y API |
| EAS Build | Expo | Compilación APK |

## 4. Flujo de autenticación

```mermaid
sequenceDiagram
    actor T as Tutor
    participant C as Web o APK
    participant A as API Express
    participant D as SQLite

    T->>C: Introducir credenciales
    C->>A: Solicitud de autenticación HTTPS
    A->>D: Validar usuario
    D-->>A: Resultado de validación
    A-->>C: Resultado y token de sesión si es válido
    C->>A: Solicitar recurso protegido
    A->>D: Validar sesión y propiedad
    D-->>A: Datos autorizados
    A-->>C: Respuesta JSON
```

La API utiliza tokens opacos asociados a sesiones.
No se describe la autenticación como JWT.

## 5. Modelo conceptual de datos

```mermaid
erDiagram
    USUARIO ||--o{ MASCOTA : posee
    USUARIO ||--o{ SESION : inicia
    USUARIO ||--o{ ALERTA : publica
    MASCOTA ||--o{ HISTORIAL : contiene
    MASCOTA o|--o{ ALERTA : puede_asociarse
```

Los lugares de interés constituyen recursos públicos.

Las mascotas cuentan con un identificador público
para acceder a su perfil mediante código QR.

El modelo es conceptual y no sustituye el esquema
físico ni las definiciones de tablas de SQLite.

## 6. Flujo de integración web y móvil

```mermaid
sequenceDiagram
    participant M as APK Android
    participant A as API
    participant D as SQLite
    participant W as Web

    M->>A: Crear mascota
    A->>D: Guardar información
    A-->>M: Resultado de creación

    W->>A: Consultar mascotas
    A->>D: Obtener recursos autorizados
    A-->>W: Mascota creada

    W->>A: Editar mascota
    A->>D: Guardar modificación
    A-->>W: Resultado de edición

    M->>A: Actualizar consulta
    A->>D: Obtener datos actualizados
    A-->>M: Mostrar modificación
```

La sincronización depende de nuevas consultas a
la API y no de un canal permanente en tiempo real.

## 7. Privacidad y seguridad

- Autenticación para recursos privados.
- Autorización basada en el propietario del recurso.
- Consentimientos para mostrar información pública.
- Comunicación HTTPS en producción.
- Identificadores UUID para perfiles públicos.
- Almacenamiento móvil de sesión mediante SecureStore.

No se afirma que la base de datos esté cifrada.

## 8. Arquitectura de despliegue

```mermaid
flowchart LR
    GW[GitHub Web/API]
    GM[GitHub Móvil]

    GW --> RW[Render Web]
    GW --> RA[Render API]
    GM --> EAS[EAS Build]

    EAS --> APK[APK Android v1.1.0]
    RW -->|HTTPS| RA
    APK -->|HTTPS| RA
    RA --> DB[(SQLite efímera)]
```

Web/API:
8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f

Android:
20004e97b88f79c64c0d009b62a16882d5e6b28c

EAS Build:
ed2aa827-a97f-4f01-9c6f-5616110582e4

## 9. Decisiones y limitaciones

Se seleccionó una API compartida para centralizar
las reglas de negocio y reducir la duplicación
de información entre aplicaciones cliente.

SQLite facilita la gestión de datos en el alcance
académico del proyecto.

El almacenamiento de Render Free es efímero
en el despliegue actual.

Para una futura versión se propone:

- Almacenamiento persistente.
- Copias de seguridad.
- Proveedor de recuperación por correo.
- Monitorización de servicios.
- Optimización de dependencias y bundle.
- Evaluación de sincronización en tiempo real.

Estas propuestas no representan funcionalidades
implementadas en ECM.

## 10. Referencias

- [README principal](../../README.md).
- [Pruebas](../../PRUEBAS.md).
- [Integración I-02](INTEGRACION_I02.md).
- [Cierre final](PARTE7_CIERRE_FINAL.md).
- [Repositorio Android](https://github.com/heycamQC/petpass-movil).
