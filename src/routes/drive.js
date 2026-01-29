import { Router } from 'express';
import { getAllDrives } from '../controllers/drive';

const router = Router();

router.get('/drives', getAllDrives);

export default router;
