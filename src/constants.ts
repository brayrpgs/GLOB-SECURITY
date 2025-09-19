// Base API's url
export const BASE_URL_API = '/api';

// Possible payment methods
export const EnumPaymentMethods = ['card', 'paypal'] as const;
export type PaymentMethods = typeof EnumPaymentMethods[number];

// TODO: extend and revise this data
export const Status = {
    INACTIVE: 0,
    ACTIVE: 1
};

// TODO: extend and revise this data
export const Memberships = { 
    REGULAR: 1,
    PREMIUM: 2,
    COMPANY: 3
};

// Centralized validations
export const validations = {
    EMAIL: {
        MAX_LENGTH: 254
    },
    USERNAME: {
        MIN_LENGTH: 3,
        MAX_LENGTH: 50
    },
    PASSWORD: {
        REGEX: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,128}$/,
        MIN_LENGTH: 8,
        MAX_LENGTH: 128
    },
    AVATAR_URL: {
        MAX_LENGTH: 2083
    },
    TOKEN: {
        MIN_LENGTH: 5,
        MAX_LENGTH: 7
    },
    PAYMENT: {
        LAST_FOUR_DIGITS: { MIN: 0, MAX: 9999 }
    }
};

// Default API messages (using values from validations)
export const API_MESSAGES = {
    // Generic responses
    UNKOWN_ERROR_RESPONSE: 'An unexpected error has ocurred. Please try again.',
    INPUT_VALIDATION_ERROR_RESPONSE: 'Operation was not successful. Check the error list and fix the request data.',

    // Validation messages
    INVALID_EMAIL: 'E-mail is not valid.',
    EMAIL_TOO_LONG: `Email must be at most ${validations.EMAIL.MAX_LENGTH} characters.`,

    USERNAME_REQUIRED: 'Username is required.',
    USERNAME_LENGTH: `Username must be between ${validations.USERNAME.MIN_LENGTH}-${validations.USERNAME.MAX_LENGTH} characters.`,

    PASSWORD_REQUIRED: 'Password is required.',
    PASSWORD_LENGTH: `Password must be between ${validations.PASSWORD.MIN_LENGTH}-${validations.PASSWORD.MAX_LENGTH} characters.`,
    PASSWORD_COMPLEXITY: 'Password must contain at least one uppercase letter, one number, and one special character.',

    INVALID_AVATAR_URL: 'Avatar URL must be a valid URL.',
    AVATAR_URL_TOO_LONG: `Avatar URL must be at most ${validations.AVATAR_URL.MAX_LENGTH} characters.`,

    INVALID_USER_ID: 'User ID must be an integer.',

    // Account specific messages
    ACCOUNT_NOT_FOUND: 'Account not found.',
    ACCOUNT_DELETED: 'Account deleted successfully.',
    INVALID_CREDENTIALS: 'Credentials are not valid.',

    // Recover password messages
    TOKEN_REQUIRED: 'Recovery token is required.',
    TOKEN_NOT_FOUND: 'Recovery token was not found.',
    TOKEN_INVALID: 'Recovery token is invalid.',
    TOKEN_ALREADY_USED: 'This recovery token has already been used.',
    TOKEN_EXPIRED: 'This recovery token has expired.',
    TOKEN_VALID: 'Recovery token is valid.',
    TOKEN_CREATED: 'Recovery token created successfully! Check your email and follow instructions to update your password.',

    // PaymentInfo messages
    INVALID_PAYMENT_INFO_OBJECT: 'Payment information must be a valid object.',
    INCOMPLETE_PAYMENT_INFO: 'Payment information is incomplete. Please provide method, lastFourDigits, status, and nextPaymentDate.',
    INVALID_PAYMENT_METHOD: `Payment method is not valid. Must be one of: ${EnumPaymentMethods.map((method) => method)}`,
    INVALID_LAST_FOUR_DIGITS: `Last four digits must be a number between ${validations.PAYMENT.LAST_FOUR_DIGITS.MIN}-${validations.PAYMENT.LAST_FOUR_DIGITS.MAX}.`,
    INVALID_PAYMENT_STATUS: 'Payment status must be 0 (inactive) or 1 (active).',
    INVALID_NEXT_PAYMENT_DATE: 'Next payment date must be a valid date. Format is: YYYY-MM-DD.'
};

// Possible user status
export const EnumUserStatus = ['active', 'inactive', 'suspended', 'banned'] as const;
export type UserStatus = typeof EnumUserStatus[number];
