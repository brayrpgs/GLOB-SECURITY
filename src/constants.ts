// Possible user status
export const EnumUserStatus = ['active', 'inactive', 'suspended', 'banned'] as const;
export type UserStatus = typeof EnumUserStatus[number];

// Possible payment methods
export const EnumPaymentMethods = ['card', 'paypal'] as const;
export type PaymentMethods = typeof EnumPaymentMethods[number];

// Base API's url
export const BASE_URL_API = '/api/users';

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

    // Controller-specific messages
    ACCOUNT_NOT_FOUND: 'Account not found.',
    ACCOUNT_DELETED: 'Account deleted successfully.',
    INVALID_CREDENTIALS: 'Credentials are not valid.'
};


// TODO: extend this data
export const Status = {
    INACTIVE: 0,
    ACTIVE: 1
};

export const Memberships = { 
    REGULAR: 1
};
