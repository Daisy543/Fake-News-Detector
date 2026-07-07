import { Router } from 'express';
import { verifyClaim } from '../controllers/verify.controller.js';

const router = Router();

// POST /api/verify  { claim: "some text or URL" }
router.post('/', verifyClaim);

export default router;
