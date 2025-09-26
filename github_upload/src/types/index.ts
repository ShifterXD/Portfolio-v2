export interface SiteConfig {
  name: string
  title: string
  description: string
  tagline: string
  url: string
  author: {
    name: string
    email: string
    bio: string
    avatar: string
    location: string
  }
  social: {
    telegram?: string
    instagram?: string
    linkedin?: string
    github?: string
    email?: string
  }
}

export interface Skill {
  name: string
  category: 'Frontend' | 'Backend' | 'Workflow'
  icon?: string
  proficiency?: number
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  image: string
  demoUrl?: string
  githubUrl?: string
  tags: string[]
  featured: boolean
  year: number
  status: 'completed' | 'in-progress' | 'archived'
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  content: string
  date: string
  readingTime: string
  tags: string[]
  featured: boolean
  image?: string
  author: string
}

export interface ContactForm {
  name: string
  email: string
  message: string
}

export interface AnalyticsConfig {
  googleAnalyticsId?: string
  plausibleDomain?: string
  umamiWebsiteId?: string
}