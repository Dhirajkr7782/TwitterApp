import express from 'express';
import {
  profile,
  getUserById,
  updateUser,
  followUser,
  unfollowUser,
  searchUsers,
  deleteUser
} from "../controllers/user.controllers.js";
import { verifyToken } from '../middlewares/auth.middleware.js';
const userRoutes = express.Router();

userRoutes.get('/profile', verifyToken, profile);

userRoutes.get('/profile/:id', verifyToken, getUserById);

userRoutes.put('/profile', verifyToken, updateUser);

userRoutes.put('/:id/follow', verifyToken, followUser);

userRoutes.delete('/:id/delete', verifyToken, deleteUser);

userRoutes.put('/:id/unfollowUser', verifyToken, unfollowUser);

userRoutes.get('/search/:query', verifyToken, searchUsers);

export default userRoutes;