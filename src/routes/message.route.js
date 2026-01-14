import express from 'express';
import { getAllMessage, sendMessage } from '../controller/message.controller.js';
import { protectUser } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/send/:id/:chatId', protectUser, sendMessage);

router.get('/all/:userId', protectUser, getAllMessage);

export default router;