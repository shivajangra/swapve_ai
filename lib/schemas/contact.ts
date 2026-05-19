import { z } from 'zod'

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  email: z.string().trim().email('Please enter a valid email'),
  message: z.string().trim().min(1, 'Message is required'),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>
