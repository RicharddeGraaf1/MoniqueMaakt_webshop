import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Vul je naam in').max(100, 'Je naam is te lang'),
  email: z.string().trim().email('Ongeldig e-mailadres').max(200, 'Je e-mailadres is te lang'),
  message: z
    .string()
    .trim()
    .min(1, 'Vul een bericht in')
    .max(5000, 'Je bericht is te lang (maximaal 5000 tekens)'),
  website: z.string().optional(), // valstrik voor spambots
})

export type ContactFormData = z.infer<typeof contactSchema>
