import express from 'express';
import { loginAccount, logoutAccount, registerAccount } from '../controller/auth.controller.js';
import { userVlidate } from '../validator/user.validator.js';
import { protectUser } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/register', userVlidate, registerAccount);

router.post('/login', protectUser, userVlidate, loginAccount);

router.post('/logout/:userId',protectUser, logoutAccount);

export default router;