import { Metadata } from 'next'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Projects } from '@/components/sections/projects'

export const metadata: Metadata = {
  title: 'Projects - Pavel Tagiev',
  description: 'A showcase of my web development projects, featuring modern technologies like Next.js, React, TypeScript, and more.',
  openGraph: {
    title: 'Projects - Pavel Tagiev',
    description: 'A showcase of my web development projects, featuring modern technologies like Next.js, React, TypeScript, and more.',
    type: 'website',
  },
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="pt-24 pb-16 bg-gradient-to-br from-white via-purple-50/30 to-white dark:from-gray-950 dark:via-purple-950/20 dark:to-gray-950">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              My Projects
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A showcase of my work, featuring modern web technologies and thoughtful design
            </p>
          </div>
        </div>
      </section>

      <Projects />

      <Footer />
    </main>
  )
}