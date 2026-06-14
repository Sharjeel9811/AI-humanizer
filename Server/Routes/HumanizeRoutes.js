import { Router } from 'express';
import { humanize, detect } from '../Controllers/HumanizeController.js';

const router = Router();

router.post('/humanize', humanize);
router.post('/detect', detect);

export default router;
