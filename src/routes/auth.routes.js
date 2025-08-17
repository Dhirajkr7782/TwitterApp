import express from 'express';
import { createUser,login ,profile} from '../controllers/user.controllers.js';
import { verifyToken } from '../middlewares/auth.middleware.js';
const authRoutes = express.Router();

authRoutes.post('/register',createUser)
authRoutes.post('/login',login)


export default authRoutes;