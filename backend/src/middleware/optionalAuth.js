import {requireAuth} from './requireAuth.js'
export function optionalAuth(req,res,next) {
  if(req.get('Authorization')) return requireAuth(req,res,next)
  return next()
}
