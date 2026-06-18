import { Schema, model, type Document } from 'mongoose'

export interface IEnquiry extends Document {
  name: string
  email: string
  phone: string
  workshop: string
  createdAt: Date
}

const enquirySchema = new Schema<IEnquiry>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  workshop: {
    type: String,
    required: true,
    default: 'AI & Robotics Summer Workshop',
  },
  createdAt: { type: Date, default: Date.now },
})

export default model<IEnquiry>('Enquiry', enquirySchema)
