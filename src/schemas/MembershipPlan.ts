// Zod's schema for object 'MembershipPlan'
import z from 'zod'

export const MembershipPlanSchema = z.object({
  idMembershipPlan: z.number(),
  name: z.string(),
  description: z.string(),
  amount: z.number(),
})
export type MembershipPlan = z.infer<typeof MembershipPlanSchema>