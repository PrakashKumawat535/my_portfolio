import express from 'express';
import { registerAdmin, loginAdmin, getMe } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/register', protect, registerAdmin); // Protected - for initial admin setup only
router.post('/login', loginAdmin);
router.get('/me', protect, getMe);

export default router;
