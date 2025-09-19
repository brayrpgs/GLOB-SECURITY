// Routes that interact in some way with recoverying a password
import { Router } from 'express';
import { API_MESSAGES, validations } from '../constants';
import { body } from 'express-validator';
import { validateInputData } from '@middlewares/InputValidation';
import { RecoverPasswordController } from '@controllers/RecoverPasswordController';

const RecoverPasswordRouter = Router();

// Request for OTP to recover password
RecoverPasswordRouter.post('/',
    body('email')
        .isEmail()
            .withMessage(API_MESSAGES.INVALID_EMAIL)
        .isLength({ max: validations.EMAIL.MAX_LENGTH })
            .withMessage(API_MESSAGES.EMAIL_TOO_LONG),
    validateInputData,
    RecoverPasswordController.createToken
)

// Validate OTP to update password
RecoverPasswordRouter.post('/validate',
    body('otp')
        .notEmpty()
            .withMessage(API_MESSAGES.TOKEN_REQUIRED)
        .isLength({ min: validations.TOKEN.MIN_LENGTH, max: validations.TOKEN.MAX_LENGTH})
            .withMessage(API_MESSAGES.TOKEN_INVALID),
    validateInputData,
    RecoverPasswordController.validateToken
)

export default RecoverPasswordRouter;