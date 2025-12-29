import express from 'express';
import { createUser, loginUser, logout } from '../controllers/userController.js';

const userRoutes = express.Router();


userRoutes.post("/register", createUser);
userRoutes.post("/login", loginUser);
userRoutes.post("/logout", logout);



export default userRoutes;