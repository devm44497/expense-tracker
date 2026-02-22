import { login, signup } from '../controller/authcontroller.js';
import { loginvalidation, signupvalidation } from '../middlewares/authvalidation.js';

const router = require('express').Router();

router.post('/login',loginvalidation, login);
router.post('/signup',signupvalidation, signup);

export default router;
