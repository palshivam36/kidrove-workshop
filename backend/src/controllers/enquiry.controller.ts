import type { Request, Response } from 'express'
import Enquiry from '../models/Enquiry'
import { isDBConnected } from '../config/db'

export async function createEnquiry(req: Request, res: Response): Promise<void> {
  const { name, email, phone, workshop } = req.body

  const enquiryData = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    workshop: workshop?.trim() || 'AI & Robotics Summer Workshop',
  }

  try {
    if (isDBConnected()) {
      const saved = await Enquiry.create(enquiryData)
      res.status(201).json({
        success: true,
        message: "You're enrolled! We'll email the next steps shortly.",
        data: saved,
      })
      return
    }

    // No database configured/reachable — still acknowledge the submission.
    console.log('[enquiry] New submission (not persisted):', enquiryData)
    res.status(201).json({
      success: true,
      message: "You're enrolled! We'll email the next steps shortly.",
      data: enquiryData,
    })
  } catch (error) {
    console.error('[enquiry] Failed to save enquiry:', error)
    res.status(500).json({
      success: false,
      message: 'Something went wrong on our end. Please try again shortly.',
    })
  }
}
