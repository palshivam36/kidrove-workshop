import { useState } from 'react'
import type { FormErrors, RegistrationFormData, SubmitStatus } from '../types'
import { workshop } from '../data/workshop'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[6-9]\d{9}$/

const initialFormData: RegistrationFormData = {
  name: '',
  email: '',
  phone: '',
}

function validate(data: RegistrationFormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.'
  }

  if (!data.email.trim()) {
    errors.email = 'Please enter an email address.'
  } else if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!data.phone.trim()) {
    errors.phone = 'Please enter a phone number.'
  } else if (!PHONE_PATTERN.test(data.phone.trim())) {
    errors.phone = 'Enter a valid 10-digit mobile number.'
  }

  return errors
}

export default function RegistrationForm() {
  const [formData, setFormData] = useState<RegistrationFormData>(initialFormData)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [serverMessage, setServerMessage] = useState('')

  const handleChange = (field: keyof RegistrationFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    const validationErrors = validate(formData)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setStatus('submitting')
    setServerMessage('')

    try {
      const response = await fetch(`${API_URL}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          workshop: workshop.title,
        }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Something went wrong. Please try again.')
      }

      setStatus('success')
      setServerMessage(
        result.message || "You're enrolled! We'll email the next steps shortly.",
      )
      setFormData(initialFormData)
    } catch (error) {
      setStatus('error')
      setServerMessage(
        error instanceof Error
          ? error.message
          : 'Could not reach the server. Please try again in a moment.',
      )
    }
  }

  const isSubmitting = status === 'submitting'

  return (
    <section id="register" className="bg-navy">
      <div className="mx-auto max-w-xl px-5 py-20">
        <span className="font-mono text-xs font-semibold uppercase tracking-wide text-teal">
          Reserve a seat
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-cloud md:text-4xl">
          Enroll for the {workshop.startDate} cohort
        </h2>
        <p className="mt-3 font-body text-sm text-cloud/65">
          Fill in your details and our team will reach out with payment and
          onboarding steps.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
          <div>
            <label
              htmlFor="name"
              className="block font-body text-sm font-medium text-cloud/85"
            >
              Child&apos;s / Parent&apos;s name
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              disabled={isSubmitting}
              placeholder="e.g. Aarav Sharma"
              className="mt-1.5 w-full rounded-md border border-white/15 bg-white/5 px-4 py-2.5 font-body text-cloud placeholder:text-cloud/40 focus:border-teal"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 font-body text-sm text-coral">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-body text-sm font-medium text-cloud/85"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              disabled={isSubmitting}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-md border border-white/15 bg-white/5 px-4 py-2.5 font-body text-cloud placeholder:text-cloud/40 focus:border-teal"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 font-body text-sm text-coral">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block font-body text-sm font-medium text-cloud/85"
            >
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              disabled={isSubmitting}
              placeholder="10-digit mobile number"
              className="mt-1.5 w-full rounded-md border border-white/15 bg-white/5 px-4 py-2.5 font-body text-cloud placeholder:text-cloud/40 focus:border-teal"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && (
              <p id="phone-error" className="mt-1.5 font-body text-sm text-coral">
                {errors.phone}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-coral px-6 py-3 font-body text-base font-semibold text-navy transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting && (
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-navy/30 border-t-navy"
              />
            )}
            {isSubmitting ? 'Submitting…' : 'Enroll Now'}
          </button>

          {status === 'success' && (
            <p
              role="status"
              className="rounded-md border border-teal/40 bg-teal/10 px-4 py-3 font-body text-sm text-teal"
            >
              {serverMessage}
            </p>
          )}
          {status === 'error' && (
            <p
              role="alert"
              className="rounded-md border border-coral/40 bg-coral/10 px-4 py-3 font-body text-sm text-coral"
            >
              {serverMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
