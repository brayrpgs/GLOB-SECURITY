import jwt from 'jsonwebtoken'

type UserPayload = {
    id: number
}

export const generateJWT = (data: UserPayload): string => {
    const payload = data;

    const token = jwt.sign(payload, process.env.AUTH_API_JWT_SECRET, {
        expiresIn: '30d'
    })

    return token;
}
