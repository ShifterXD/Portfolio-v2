import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: '1',
    title: 'This Site',
    description: 'This website was also built by me - a modern, responsive portfolio website showcasing my work and skills.',
    longDescription: 'This very website! A modern portfolio built with Next.js 14, TypeScript, and Tailwind CSS. Features include smooth animations with Framer Motion, dark/light mode support, responsive design, contact form integration with Formspree, and optimized performance. Built with accessibility in mind and follows modern web development best practices.',
    image: '/images/projects/portfolio.jpg',
    demoUrl: 'https://paveltagiev.dev',
    githubUrl: 'https://github.com/ShifterXD/portfolio',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React'],
    featured: true,
    year: 2025,
    status: 'completed',
  },
]