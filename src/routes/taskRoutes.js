import express from 'express';
import { createTask, getTasks, deleteTask } from '../controllers/taskController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyToken);
router.post('/', createTask);
router.get('/', getTasks);
router.delete('/:id', deleteTask);

export default router;
