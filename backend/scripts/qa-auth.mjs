
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import process from 'node:process'

// =====================================================
// CONFIGURACIÓN
// =====================================================

const base =
  process.env.QA_API_URL ||
  'http://localhost:3000'

// Evitar ejecutar las pruebas contra producción.

if (
  !['localhost', '127.0.0.1'].includes(
    new URL(base).hostname
  )
) {
  throw new Error(
    'QA solo contra API local de pruebas'
  )
}

// Generar correos únicos para cada ejecución.

const tag = randomUUID().slice(0, 8)

const emailA = `ecm-a-${tag}@example.test`
const emailB = `ecm-b-${tag}@example.test`

const password = 'PruebaECM-1234'
const newPassword = 'PruebaECM-5678'

let count = 0

// =====================================================
// FUNCIÓN AUXILIAR PARA SOLICITUDES HTTP
// =====================================================

async function request(
  label,
  path,
  expected,
  {
    method = 'GET',
    body,
    token
  } = {}
) {

  const response = await fetch(
    `${base}/api${path}`,
    {
      method,

      headers: {
        ...(body
          ? {
              'Content-Type': 'application/json'
            }
          : {}),

        ...(token
          ? {
              Authorization: `Bearer ${token}`
            }
          : {})
      },

      ...(body
        ? {
            body: JSON.stringify(body)
          }
        : {}),

      signal: AbortSignal.timeout(15000)
    }
  )

  // Verificar el código HTTP recibido.

  assert.equal(
    response.status,
    expected,
    `${label}: HTTP ${response.status}, esperado ${expected}`
  )

  // HTTP 204 no contiene un cuerpo JSON.

  const data =
    response.status === 204
      ? null
      : await response.json()

  // Verificar que no se expongan contraseñas.

  if (data?.user) {
    assert.equal(
      'passwordHash' in data.user,
      false
    )

    assert.equal(
      'password' in data.user,
      false
    )
  }

  if (data && !Array.isArray(data)) {
    assert.equal(
      'passwordHash' in data,
      false
    )
  }

  count++

  console.log(
    `PASA ${count}: ${label} (${response.status})`
  )

  return data
}

// Datos de registro ficticios.

const payload = (name, email) => ({
  name,
  email,
  phone: '+59100000000',
  password
})

// =====================================================
// 1. ESTADO DE LA API
// =====================================================

console.log('\n=== ESTADO DE LA API ===')

await request(
  'Health',
  '/health',
  200
)

// =====================================================
// 2. REGISTRO
// =====================================================

console.log('\n=== REGISTRO ===')

await request(
  'Registro invalido',
  '/auth/register',
  400,
  {
    method: 'POST',
    body: {
      email: emailA,
      password: '123'
    }
  }
)

const a = await request(
  'Registro A',
  '/auth/register',
  201,
  {
    method: 'POST',
    body: payload('Tutor A', emailA)
  }
)

const b = await request(
  'Registro B',
  '/auth/register',
  201,
  {
    method: 'POST',
    body: payload('Tutor B', emailB)
  }
)

assert.notEqual(
  a.user.id,
  b.user.id
)

assert.equal(a.user.shareName, false)
assert.equal(a.user.sharePhone, false)

await request(
  'Correo duplicado normalizado',
  '/auth/register',
  409,
  {
    method: 'POST',
    body: payload(
      'Otro',
      emailA.toUpperCase()
    )
  }
)

// =====================================================
// 3. LOGIN Y AUTENTICACIÓN
// =====================================================

console.log('\n=== AUTENTICACION ===')

await request(
  'Login incorrecto',
  '/auth/login',
  401,
  {
    method: 'POST',
    body: {
      email: emailA,
      password: 'no-es-la-clave'
    }
  }
)

await request(
  'Sin token',
  '/auth/me',
  401
)

await request(
  'Token invalido',
  '/auth/me',
  401,
  {
    token: '0'.repeat(64)
  }
)

// =====================================================
// 4. CONSULTA Y EDICIÓN DE CUENTA
// =====================================================

console.log('\n=== MI CUENTA ===')

const accountA = await request(
  'Cuenta A',
  '/auth/me',
  200,
  {
    token: a.token
  }
)

assert.equal(
  accountA.id,
  a.user.id
)

const accountB = await request(
  'Cuenta B',
  '/auth/me',
  200,
  {
    token: b.token
  }
)

assert.equal(
  accountB.id,
  b.user.id
)

const profile = await request(
  'Edicion A',
  '/auth/me',
  200,
  {
    method: 'PUT',
    token: a.token,

    body: {
      name: 'Tutor A editado',
      zone: 'Centro',
      shareName: true,
      sharePhone: true
    }
  }
)

assert.equal(
  profile.name,
  'Tutor A editado'
)

assert.equal(profile.sharePhone, true)

const unchangedB = await request(
  'B sin cambios',
  '/auth/me',
  200,
  {
    token: b.token
  }
)

assert.equal(
  unchangedB.name,
  'Tutor B'
)

await request(
  'No cambiar correo',
  '/auth/me',
  400,
  {
    method: 'PUT',
    token: a.token,

    body: {
      email: emailB
    }
  }
)

// =====================================================
// 5. CAMBIO DE CONTRASEÑA
// =====================================================

console.log('\n=== CAMBIO DE CONTRASENA ===')

const second = await request(
  'Segunda sesion A',
  '/auth/login',
  200,
  {
    method: 'POST',

    body: {
      email: emailA,
      password
    }
  }
)

await request(
  'Contrasena actual incorrecta',
  '/auth/password',
  400,
  {
    method: 'PUT',
    token: a.token,

    body: {
      currentPassword: 'incorrecta',
      newPassword
    }
  }
)

await request(
  'Cambio de contrasena',
  '/auth/password',
  204,
  {
    method: 'PUT',
    token: a.token,

    body: {
      currentPassword: password,
      newPassword
    }
  }
)

await request(
  'Sesion A revocada',
  '/auth/me',
  401,
  {
    token: a.token
  }
)

await request(
  'Segunda sesion revocada',
  '/auth/me',
  401,
  {
    token: second.token
  }
)

await request(
  'Contrasena anterior rechazada',
  '/auth/login',
  401,
  {
    method: 'POST',

    body: {
      email: emailA,
      password
    }
  }
)

const renewed = await request(
  'Nueva contrasena',
  '/auth/login',
  200,
  {
    method: 'POST',

    body: {
      email: emailA,
      password: newPassword
    }
  }
)

// =====================================================
// 6. CIERRE DE SESIÓN
// =====================================================

console.log('\n=== LOGOUT ===')

await request(
  'Logout A',
  '/auth/logout',
  204,
  {
    method: 'POST',
    token: renewed.token
  }
)

await request(
  'Token logout revocado',
  '/auth/me',
  401,
  {
    token: renewed.token
  }
)

await request(
  'B sigue activo',
  '/auth/me',
  200,
  {
    token: b.token
  }
)

await request(
  'Logout B',
  '/auth/logout',
  204,
  {
    method: 'POST',
    token: b.token
  }
)

// =====================================================
// 7. REGRESIÓN DE RECURSOS
// =====================================================

console.log('\n=== RECURSOS PETPASS ===')

await request(
  'Bloqueo temporal mascotas',
  '/mascotas',
  503
)

await request(
  'Bloqueo temporal historial',
  '/mascotas/1/historial',
  503
)

await request(
  'Bloqueo temporal alertas',
  '/alertas',
  503
)

await request(
  'Lugares conservados',
  '/lugares',
  200
)

// =====================================================
// RESULTADO FINAL
// =====================================================

console.log(
  `\nQA auth: ${count} respuestas HTTP verificadas; aserciones de datos correctas.`
)
