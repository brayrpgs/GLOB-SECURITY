import { type Request, type Response, type NextFunction, json } from 'express';
import { validationResult } from 'express-validator';
import { API_MESSAGES } from '../constants';

export const validateInputData = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array(), message: API_MESSAGES.INPUT_VALIDATION_ERROR_RESPONSE });
    }
    return next();
}