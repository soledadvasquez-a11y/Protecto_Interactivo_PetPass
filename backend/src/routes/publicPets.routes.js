import {Router} from 'express'
import {getPublicPet} from '../controllers/publicPets.controller.js'
const router=Router()
router.get('/mascotas/:publicId',getPublicPet)
export default router
