// Zod's schema for object 'PaymentInfo'
import z from 'zod'
import { EnumPaymentMethods } from '../constants'

export const PaymentInfoSchema = z.object({
  idPaymentInfo: z.number(),
  idUser: z.number(),
  method: z.enum(EnumPaymentMethods),
  lastFourDigits: z.string().length(4).regex(/^\d{4}$/),
  nextPaymentDate: z.coerce.date(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})
export type PaymentInfo = z.infer<typeof PaymentInfoSchema>

// DTO Schema
export type PaymentInfoDTO = {
  payment_info_id?: number;
  user_id?: number;
  method?: number;            // Payment method (enum or ID)
  last_four_digits?: string;
  status?: number;
  next_payment_date?: string;
  page?: number;
  limit?: number;
};
