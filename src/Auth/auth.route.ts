// import {Hono} from 'hono';
// import * as authController from './auth.controller.js';

// const authRoutes = new Hono();
// //route for regester
// authRoutes.post('auth/controller')
import {Hono} from 'hono'
import * as authControllers from '../Auth/auth.controller.ts'
import { limiter } from '../middleware/rateLimiter.ts'


const authRoutes = new Hono()

// define auth routes i.e register, login


// Register new user
authRoutes.post('/auth/register', authControllers.createUser)

// Login user
authRoutes.post('/auth/login', authControllers.loginUser )





export default authRoutes