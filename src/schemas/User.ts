// Zod's schema for object 'User'
import z from 'zod'
import { EnumUserStatus } from '../constants'

export const UserSchema = z.object({
  idUser: z.number(),
  email: z.email(),
  username: z.string(),
  hashedPassword: z.string(),
  avatarUrl: z.string(),
  status: z.enum(EnumUserStatus),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})
export type User = z.infer<typeof UserSchema>

// DTO Schema
export type UserDTO = {
  user_id?: number,
  email?: string,
  username?: string,
  status?: number,
  plan_id?: number,
  page?: number,
  limit?: number,
  password?: string,
  avatar_url?: string,
}
