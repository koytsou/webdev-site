import { z } from 'zod'

export const contactFormSchema = z.object({
  full_name: z.string().min(2, 'fullNameRequired').max(100),
  email: z.string().email('emailInvalid'),
  phone: z.string().max(30).optional().or(z.literal('')),
  company: z.string().max(100).optional().or(z.literal('')),
  website_type: z.enum(['business', 'landing', 'eshop', 'portfolio', 'redesign', 'other'], {
    error: 'websiteTypeRequired'
  }),
  budget: z.enum(['under300', '300to600', '600to1000', 'over1000', 'unsure'], {
    error: 'budgetRequired'
  }),
  deadline: z.enum(['immediate', 'oneToTwo', 'thisMonth', 'noRush'], {
    error: 'deadlineRequired'
  }),
  description: z.string().min(20, 'descriptionRequired').max(2000),
  contact_method: z.enum(['email', 'phone', 'viber', 'whatsapp'], {
    error: 'contactMethodRequired'
  }),
  locale: z.enum(['el', 'en']).default('el'),
  privacy: z.literal('true', { error: 'privacyRequired' })
})

export type ContactFormData = z.infer<typeof contactFormSchema>
