export type ServiceBadge = 'popular' | 'new'

export interface Service {
  id: number
  title: string
  description: string
  image: string
  badge?: ServiceBadge
}

export const services: Service[] = [
  {
    id: 1,
    title: 'Simple AI Bot',
    description:
      'Text-in / Text-out AI chatbot for instant intelligent responses.',
    image: '/simple_ai_bot.png',
    badge: 'popular',
  },
  {
    id: 2,
    title: 'Text-to-Speech (TTS)',
    description: 'Convert any text into natural sounding speech.',
    image: '/tts.png',
  },
  {
    id: 3,
    title: 'Speech-to-Text (STT)',
    description: 'Convert speech or audio into accurate text.',
    image: '/stt.png',
  },
  {
    id: 4,
    title: 'Voice Bot (STT → AI → TTS)',
    description: 'Real-time voice conversations powered by AI.',
    image: '/voice_bot.png',
  },
  {
    id: 5,
    title: 'WhatsApp Bot',
    description: 'Automate WhatsApp conversations using webhooks.',
    image: '/whatsapp_bot.png',
    badge: 'new',
  },
  {
    id: 6,
    title: 'Marketing',
    description: 'SEO tools, WhatsApp messages and marketing automations.',
    image: '/marketing.png',
  },
  {
    id: 7,
    title: 'MFA Setup – OTP',
    description: 'Add secure OTP & multi-factor authentication to your apps.',
    image: '/mfa_setup.png',
  },
]

export const heroFeatures = [
  {
    image: '/lightning_fast.png',
    title: 'Simple & Powerful',
    description: 'Easy to use tools that deliver impressive results.',
  },
  {
    image: '/enterprise_grade.png',
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security and 99.9% uptime.',
  },
  {
    image: '/easy_integration.png',
    title: 'Built for Everyone',
    description: 'For developers, marketers and businesses.',
  },
]