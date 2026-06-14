import { Router } from 'express';
import { createCheckoutSession, verifyCheckoutSession } from '../Controllers/PaymentController.js';

const router = Router();

router.post('/checkout-session', createCheckoutSession);
router.get('/verify-session', verifyCheckoutSession);

export default router;
