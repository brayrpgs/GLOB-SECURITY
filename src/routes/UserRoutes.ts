// Routes declaration for users' accounts
import { Router } from 'express';
import { API_MESSAGES, EnumPaymentMethods, validations } from '../constants';
import { body, param } from 'express-validator';
import { validateInputData } from '@middlewares/InputValidation';
import { UserController } from '@controllers/UserController';

const UserRouter = Router();

// Get account with filters from query params
UserRouter.get("/", UserController.getAccount);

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
    body('paymentInfo')
        .optional()
        .custom((value) => {
            // Validate it is an object
            if (typeof value !== 'object' || Array.isArray(value)) {
                throw new Error(API_MESSAGES.INVALID_PAYMENT_INFO_OBJECT);
            }

            // Validate all values are sent
            if (value.method === undefined ||
                value.lastFourDigits === undefined ||
                value.status === undefined ||
                value.nextPaymentDate === undefined) {
                throw new Error(API_MESSAGES.INCOMPLETE_PAYMENT_INFO);
            }
            return true;
        }),
    body('paymentInfo.method')
        .isIn(EnumPaymentMethods)
            .withMessage(API_MESSAGES.INVALID_PAYMENT_METHOD),
    body('paymentInfo.lastFourDigits')
        .isInt({ min: validations.PAYMENT.LAST_FOUR_DIGITS.MIN, max: validations.PAYMENT.LAST_FOUR_DIGITS.MAX })
            .withMessage(API_MESSAGES.INVALID_LAST_FOUR_DIGITS),
    body('paymentInfo.status')
        .isInt({ min: 0, max: 1 })
            .withMessage(API_MESSAGES.INVALID_PAYMENT_STATUS),
    body('paymentInfo.nextPaymentDate')
        .isISO8601()
            .withMessage(API_MESSAGES.INVALID_NEXT_PAYMENT_DATE),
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
    body('paymentInfo')
        .optional()
        .custom((value) => {
            // Validate it is an object
            if (typeof value !== 'object' || Array.isArray(value)) {
                throw new Error(API_MESSAGES.INVALID_PAYMENT_INFO_OBJECT);
            }

            // Validate all values are sent
            if (value.method === undefined ||
                value.lastFourDigits === undefined ||
                value.status === undefined ||
                value.nextPaymentDate === undefined) {
                throw new Error(API_MESSAGES.INCOMPLETE_PAYMENT_INFO);
            }
            return true;
        }),
    body('paymentInfo.method')
        .isIn(EnumPaymentMethods)
            .withMessage(API_MESSAGES.INVALID_PAYMENT_METHOD),
    body('paymentInfo.lastFourDigits')
        .isInt({ min: validations.PAYMENT.LAST_FOUR_DIGITS.MIN, max: validations.PAYMENT.LAST_FOUR_DIGITS.MAX })
            .withMessage(API_MESSAGES.INVALID_LAST_FOUR_DIGITS),
    body('paymentInfo.status')
        .isInt({ min: 0, max: 1 })
            .withMessage(API_MESSAGES.INVALID_PAYMENT_STATUS),
    body('paymentInfo.nextPaymentDate')
        .isISO8601()
            .withMessage(API_MESSAGES.INVALID_NEXT_PAYMENT_DATE),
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
