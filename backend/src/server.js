
import express from 'express'
import cors from 'cors'
import process from 'node:process'

import authRouter from './routes/auth.routes.js'

import petsRouter from './routes/pets.routes.js'

import medicalRecordsRouter, {
  petHistoryRouter
} from './routes/medicalRecords.routes.js'

import placesRouter from './routes/places.routes.js'
import alertsRouter from './routes/alerts.routes.js'

const app = express()
const PORT = process.env.PORT || 3000

// =====================================================
// CONFIGURACIÓN GENERAL
// =====================================================

// Habilitar CORS para PetPass Web y Mobile.
app.use(cors())

// Permitir peticiones con JSON.
app.use(express.json())

// =====================================================
// ESTADO DE LA API
// =====================================================

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok'
  })
})

// =====================================================
// ECM - AUTENTICACIÓN
// =====================================================

app.use('/api/auth', authRouter)

// =====================================================
// ECM - BLOQUEO TEMPORAL DE RECURSOS
// =====================================================

// Durante el primer bloque, las mascotas, historiales
// y alertas todavía no tienen autorización por tutor.
//
// Retirar este bloqueo únicamente en la Parte 4,
// después de implementar y verificar la propiedad
// de los recursos.

app.use(
  [
    '/api/mascotas',
    '/api/historial',
    '/api/alertas'
  ],
  (req, res) => {
    res.status(503).json({
      error: 'Módulo en integración ECM: disponible al completar la Parte 4'
    })
  }
)

// =====================================================
// RUTAS EXISTENTES DE PETPASS
// =====================================================

// Historial médico por mascota.
app.use(
  '/api/mascotas/:petId/historial',
  petHistoryRouter
)

// Rutas principales.
app.use('/api/mascotas', petsRouter)
app.use('/api/historial', medicalRecordsRouter)
app.use('/api/lugares', placesRouter)
app.use('/api/alertas', alertsRouter)

// =====================================================
// RUTAS NO ENCONTRADAS
// =====================================================

app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada'
  })
})

// =====================================================
// MANEJO DE ERRORES
// =====================================================

app.use((err, req, res, next) => {

  if (res.headersSent) {
    return next(err)
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'JSON inválido'
    })
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'Solicitud demasiado grande'
    })
  }

  console.error(
    'Error interno API:',
    err.name
  )

  return res.status(500).json({
    error: 'Error interno de la API'
  })
})

// =====================================================
// INICIAR SERVIDOR
// =====================================================

app.listen(PORT, () => {
  console.log(
    `API de PetPass en http://localhost:${PORT}`
  )
})
