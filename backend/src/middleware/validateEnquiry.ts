import type { Request, Response, NextFunction } from 'express'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[6-9]\d{9}$/

export function validateEnquiry(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const { name, email, phone } = req.body ?? {}
  const errors: Record<string, string> = {}

  if (typeof name !== 'string' || !name.trim()) {
    errors.name = 'Name is required.'
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (typeof email !== 'string' || !email.trim()) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Email format is invalid.'
  }

  if (typeof phone !== 'string' || !phone.trim()) {
    errors.phone = 'Phone number is required.'
  } else if (!PHONE_PATTERN.test(phone.trim())) {
    errors.phone = 'Phone number must be a valid 10-digit mobile number.'
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      success: false,
      message: 'Please fix the highlighted fields.',
      errors,
    })
    return
  }

  next()
}
