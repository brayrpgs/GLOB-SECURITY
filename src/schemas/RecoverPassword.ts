// Zod's schema for object 'RecoverPassword'
import z from 'zod'

export const RecoverPasswordSchema = z.object({
  idRecoverPassword: z.number(),
  idUser: z.number(),
  otp: z.string(), 
  isUsed: z.boolean(),
  expiryDate: z.coerce.date(),
})
export type RecoverPassword = z.infer<typeof RecoverPasswordSchema>