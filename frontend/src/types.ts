export interface WorkshopInfo {
  title: string
  tagline: string
  description: string
  ageGroup: string
  duration: string
  mode: string
  fee: string
  startDate: string
}

export interface LearningOutcome {
  id: string
  text: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface RegistrationFormData {
  name: string
  email: string
  phone: string
}

export type FormErrors = Partial<Record<keyof RegistrationFormData, string>>

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'
