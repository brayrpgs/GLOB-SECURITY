// Routes declaration for users' accounts
import { Router } from 'express';
import { API_MESSAGES, validations } from '../constants';
import { body, param } from 'express-validator';
import { validateInputData } from '@middlewares/InputValidation';
import { UserController } from '@controllers/UserController';

const UserRouter = Router();

// Get account with filters from query params
UserRouter.get("/account", UserController.getAccount);

// Create a new user 
UserRouter.post('/',
    body('email')
        .isEmail()
            .withMessage(API_MESSAGES.INVALID_EMAIL)
        .isLength({ max: validations.EMAIL.MAX_LENGTH })
            .withMessage(API_MESSAGES.EMAIL_TOO_LONG),
    body('username')
        .notEmpty()
            .withMessage(API_MESSAGES.USERNAME_REQUIRED)
        .isLength({ min: validations.USERNAME.MIN_LENGTH, max: validations.USERNAME.MAX_LENGTH })
            .withMessage(API_MESSAGES.USERNAME_LENGTH),
    body('password')
        .notEmpty()
            .withMessage(API_MESSAGES.PASSWORD_REQUIRED)
        .isLength({ min: validations.PASSWORD.MIN_LENGTH, max: validations.PASSWORD.MAX_LENGTH })
            .withMessage(API_MESSAGES.PASSWORD_LENGTH)
        .matches(validations.PASSWORD.REGEX)
            .withMessage(API_MESSAGES.PASSWORD_COMPLEXITY),
    body('avatar_url')
        .optional()
        .isURL()
            .withMessage(API_MESSAGES.INVALID_AVATAR_URL)
        .isLength({ max: validations.AVATAR_URL.MAX_LENGTH })
            .withMessage(API_MESSAGES.AVATAR_URL_TOO_LONG),
    validateInputData,
    UserController.createAccount
);

// Update user
UserRouter.put('/:id',
    param('id')
        .isInt()
            .withMessage(API_MESSAGES.INVALID_USER_ID),
    body('email')
        .optional()
        .isEmail()
            .withMessage(API_MESSAGES.INVALID_EMAIL)
        .isLength({ max: validations.EMAIL.MAX_LENGTH })
            .withMessage(API_MESSAGES.EMAIL_TOO_LONG),
    body('username')
        .optional()
        .isLength({ min: validations.USERNAME.MIN_LENGTH, max: validations.USERNAME.MAX_LENGTH })
            .withMessage(API_MESSAGES.USERNAME_LENGTH),
    body('password')
        .optional()
        .isLength({ min: validations.PASSWORD.MIN_LENGTH, max: validations.PASSWORD.MAX_LENGTH })
            .withMessage(API_MESSAGES.PASSWORD_LENGTH)
        .matches(validations.PASSWORD.REGEX)
            .withMessage(API_MESSAGES.PASSWORD_COMPLEXITY),
    body('avatar_url')
        .optional()
        .isURL()
            .withMessage(API_MESSAGES.INVALID_AVATAR_URL)
        .isLength({ max: validations.AVATAR_URL.MAX_LENGTH })
            .withMessage(API_MESSAGES.AVATAR_URL_TOO_LONG),
    validateInputData,
    UserController.updateAccount
);

// Delete an account
UserRouter.delete('/:id',
    param('id')
        .isInt()
            .withMessage(API_MESSAGES.INVALID_USER_ID),
    validateInputData,
    UserController.deleteAccount
);

// Login
UserRouter.post('/login',
    body('email')
        .isEmail()
            .withMessage(API_MESSAGES.INVALID_EMAIL),
    body('password')
        .notEmpty()
            .withMessage(API_MESSAGES.PASSWORD_REQUIRED),
    validateInputData,
    UserController.login
);

export default UserRouter;
