'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const clientSchema = z.object({
  full_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  website_type: z.enum(['business', 'landing', 'eshop', 'portfolio', 'redesign', 'other']),
  budget: z.enum(['under300', '300to600', '600to1000', 'over1000', 'unsure']),
  deadline: z.enum(['immediate', 'oneToTwo', 'thisMonth', 'noRush']),
  description: z.string().min(20),
  contact_method: z.enum(['email', 'phone', 'viber', 'whatsapp']),
  privacy: z.boolean().refine((v) => v === true)
})

export type ContactFormValues = z.infer<typeof clientSchema>

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export function useContactForm(locale: string) {
  const [formState, setFormState] = useState<FormState>('idle')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      full_name: '',
      email: '',
      phone: '',
      company: '',
      description: '',
      privacy: false
    }
  })

  const onSubmit = async (values: ContactFormValues) => {
    setFormState('submitting')

    const formData = new FormData()
    formData.append('full_name', values.full_name)
    formData.append('email', values.email)
    if (values.phone) formData.append('phone', values.phone)
    if (values.company) formData.append('company', values.company)
    formData.append('website_type', values.website_type)
    formData.append('budget', values.budget)
    formData.append('deadline', values.deadline)
    formData.append('description', values.description)
    formData.append('contact_method', values.contact_method)
    formData.append('locale', locale)
    formData.append('privacy', 'true')
    formData.append('website_url_trap', '') // honeypot — always empty for real users
    if (selectedFile) formData.append('file', selectedFile)

    try {
      const res = await fetch('/api/contact', { method: 'POST', body: formData })
      const json = await res.json()
      if (json.success) {
        setFormState('success')
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  const reset = () => {
    setFormState('idle')
    setSelectedFile(null)
    form.reset()
  }

  return { form, formState, onSubmit, selectedFile, setSelectedFile, reset }
}
