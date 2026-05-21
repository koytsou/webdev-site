export type WebsiteType = 'business' | 'landing' | 'eshop' | 'portfolio' | 'redesign' | 'other'
export type Budget = 'under300' | '300to600' | '600to1000' | 'over1000' | 'unsure'
export type Deadline = 'immediate' | 'oneToTwo' | 'thisMonth' | 'noRush'
export type ContactMethod = 'email' | 'phone' | 'viber' | 'whatsapp'
export type RequestStatus = 'new' | 'contacted' | 'in_progress' | 'completed' | 'rejected'
export type Locale = 'el' | 'en'

export interface ContactFormPayload {
  full_name: string
  email: string
  phone?: string
  company?: string
  website_type: WebsiteType
  budget: Budget
  deadline: Deadline
  description: string
  file_url?: string
  contact_method: ContactMethod
  locale: Locale
}

export interface ApiResponse {
  success: boolean
  message: string
  errors?: Record<string, string[]>
}

export interface ClientRequest extends ContactFormPayload {
  id: string
  created_at: string
  status: RequestStatus
  ip_hash?: string
  user_agent?: string
}
