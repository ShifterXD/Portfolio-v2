import type { SiteConfig } from '@/types'

export const siteConfig: SiteConfig = {
  name: 'Pavel Tagiev',
  title: 'Pavel Tagiev - Full-Stack Developer',
  description: '18-year-old full-stack developer building lightweight AI and automation workflows for solopreneurs. Specializing in Next.js, TypeScript, Telegram bots, and modern web technologies.',
  tagline: 'Building automation workflows that make a difference',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://paveltagiev.dev',
  author: {
    name: 'Pavel Tagiev',
    email: 'paveltagievwork@gmail.com',
    bio: '18-year-old full-stack developer (aka Shifter) building lightweight AI and automation workflows for solopreneurs. Based in Stuttgart, Germany, passionate about performance, accessibility, and shipping fast.',
    avatar: '/images/avatar.jpg', // TODO: Add your photo to public/images/
    location: 'Stuttgart, Germany',
  },
  social: {
    telegram: 'https://t.me/ShifterXD',
    instagram: 'https://www.instagram.com/pavel.tagiev',
    linkedin: 'https://www.linkedin.com/in/pavel-tagiev',
    github: 'https://github.com/ShifterXD',
  },
}