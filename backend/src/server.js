
import express from 'express'
import cors from 'cors'
import process from 'node:process'

import publicPetsRouter from './routes/publicPets.routes.js'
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
app.use('/api', (req,res,next) => { res.set('Cache-Control','no-store'); next() })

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
app.use('/api/publico', publicPetsRouter)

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
