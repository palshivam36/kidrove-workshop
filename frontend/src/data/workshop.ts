import type { FAQItem, LearningOutcome, WorkshopInfo } from '../types'

export const workshop: WorkshopInfo = {
  title: 'AI & Robotics Summer Workshop',
  tagline: 'Live online cohort · Ages 8–14',
  description:
    "A 4-week hands-on program where kids go from curious to capable — building real robots, training simple AI models, and shipping a project they're proud to demo to family and friends.",
  ageGroup: '8–14 Years',
  duration: '4 Weeks',
  mode: 'Online',
  fee: '₹2,999',
  startDate: '15 July 2026',
}

export const learningOutcomes: LearningOutcome[] = [
  {
    id: 'lo-1',
    text: 'Build and program a simple robot using beginner-friendly hardware kits and block-based code.',
  },
  {
    id: 'lo-2',
    text: 'Understand core AI & machine learning concepts through hands-on, age-appropriate experiments.',
  },
  {
    id: 'lo-3',
    text: 'Write basic Python to control sensors, motors, and simple decision-making logic.',
  },
  {
    id: 'lo-4',
    text: 'Design and train a personal AI mini-project, such as an image classifier or chatbot.',
  },
  {
    id: 'lo-5',
    text: 'Practice problem-solving and debugging by testing and improving their own builds.',
  },
  {
    id: 'lo-6',
    text: 'Present a finished project confidently in a live demo day with peers and mentors.',
  },
]

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Does my child need any prior coding experience?',
    answer:
      'No prior experience is required. The workshop starts from the basics and is designed for first-time learners aged 8 to 14, with mentors adjusting pace to the group.',
  },
  {
    id: 'faq-2',
    question: 'What equipment or software is needed to join?',
    answer:
      'A laptop or desktop with a stable internet connection and a webcam is enough to start. A specific beginner-friendly hardware kit (sourced separately) is needed only for the robotics-building sessions, and the full list is shared after enrollment.',
  },
  {
    id: 'faq-3',
    question: 'Will sessions be live, and what if we miss one?',
    answer:
      'Yes, classes are live and interactive in small groups. Every session is recorded and shared within 24 hours, so missing a class never means falling behind.',
  },
  {
    id: 'faq-4',
    question: 'Is there a certificate at the end of the workshop?',
    answer:
      'Yes. Every child who completes the 4 weeks and the final demo day project receives a certificate of completion they can showcase.',
  },
]
