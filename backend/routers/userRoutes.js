import express from 'express'
import { emailVerify, forgetpassword, login, logout, register, resendVerification, restPsdVerification } from '../controllers/userHandler.js'
import { validateUser } from '../validators/loginValidator.js'
import { check, validate } from '../validators/validate.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import { registerValidation } from '../validators/registerValidator.js'
const routers=express.Router()
routers.post('/register',registerValidation(),validate,register)
routers.get('/verify/:token',emailVerify)
routers.post('/login',validateUser(),validate,login)
routers.post('/forget-password',forgetpassword)
routers.get('/check',authMiddleware,check)
routers.get('/logout',authMiddleware,logout)
routers.post('/rest-verify/:token',restPsdVerification)
routers.post('/resendVerification',resendVerification)
export {routers}
