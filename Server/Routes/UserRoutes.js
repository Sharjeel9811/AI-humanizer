import { Router } from 'express';
import { Logout, consumeCredits, getUserByEmail, googleAuth } from '../Controllers/UserController.js';

const router = Router();

router.post('/google', googleAuth);
router.post('/logout', Logout);
router.get('/me', getUserByEmail);
router.post('/consume-credits', consumeCredits);

export default router;
