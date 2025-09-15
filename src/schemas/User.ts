// Zod's schema for object 'User'
import z from 'zod'
import { EnumUserStatus } from '../constants'

export const UserSchema = z.object({
  idUser: z.number(),
  email: z.email(),
  username: z.string(),
  hashedPassword: z.string(),
  avatarUrl: z.url(),
  status: z.enum(EnumUserStatus),
  createdAt: z.coerce.date(), 
  updatedAt: z.coerce.date(),
})
export type User = z.infer<typeof UserSchema>