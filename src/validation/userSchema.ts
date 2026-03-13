import { z } from "zod"

export const userSchema = z.object({
  name: z.string().min(1, "Name required"),
  email: z.string() .min(1, "Email is required").email("Invalid email"),
})

export type User = z.infer<typeof userSchema>