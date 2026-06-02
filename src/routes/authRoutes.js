import express from 'express';
import { signup, login, logout, googleAuth, googleAuthCallback } from '../controllers/authController.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/logout', logout);
router.get('/google', googleAuth);
router.get('/google/callback', googleAuthCallback);

export default router;
