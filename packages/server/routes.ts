import express from 'express';
import { ChatController } from './controllers/chat.controller';

const router = express.Router();

router.post('/api/chat', ChatController.sendMessage);

export default router;
