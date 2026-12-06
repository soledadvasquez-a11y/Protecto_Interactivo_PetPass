
import { Router } from 'express'

import {
  register,
  login,
  me,
  updateMe,
  changePassword,
  logout
} from '../controllers/auth.controller.js'

import {
  requireAuth
} from '../middleware/requireAuth.js'

import {
  authRateLimit
} from '../middleware/authRateLimit.js'

const router = Router()

// =====================================================
// RUTAS PÚBLICAS
// =====================================================

// Registrar un nuevo tutor.
router.post(
  '/register',
  authRateLimit,
  register
)

// Iniciar sesión.
router.post(
  '/login',
  authRateLimit,
  login
)

// =====================================================
// RUTAS AUTENTICADAS
// =====================================================

// Consultar los datos del usuario autenticado.
router.get(
  '/me',
  requireAuth,
  me
)

// Actualizar los datos personales.
router.put(
  '/me',
  requireAuth,
  updateMe
)

// Cambiar la contraseña.
router.put(
  '/password',
  requireAuth,
  authRateLimit,
  changePassword
)

// Cerrar la sesión actual.
router.post(
  '/logout',
  requireAuth,
  logout
)

export default router
