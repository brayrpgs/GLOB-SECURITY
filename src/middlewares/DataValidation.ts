import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'
import { UserSchema } from '@schemas/User'
import { API_MESSAGES } from '../constants'

export const validateData = (req: Request, res: Response, next: NextFunction) => {
    try {
        const parseResult = UserSchema.safeParse(req.body)
        console.log(parseResult)

        if (parseResult.success) {
            next()
        }

        throw new Error(API_MESSAGES.UNKOWN_ERROR_RESPONSE)
    } catch (error) {

        if (error instanceof ZodError) {
            const errorMessages = error.issues.map(issue => ({
                message: `${issue.path.join('.')} is ${issue.message}`,
            }))
            
            return res.status(400).json({ error: 'Invalid data', details: errorMessages })

        } else {
            return res.status(500).json({ error: API_MESSAGES.UNKOWN_ERROR_RESPONSE })
        }

    }
}