'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUp, Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { siteConfig } from '@/data/site'

const socialIcons = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="container-custom py-12">
        <div className="flex flex-col items-center space-y-8">
          {/* Social Links */}
          <div className="flex space-x-6">
            {Object.entries(siteConfig.social).map(([platform, url]) => {
              if (!url) return null
              const Icon = socialIcons[platform as keyof typeof socialIcons]
              if (!Icon) return null

              return (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-gray-600 shadow-sm hover:text-purple-600 hover:shadow-md dark:bg-gray-800 dark:text-gray-400 dark:hover:text-purple-400 transition-all duration-200"
                  aria-label={`Follow on ${platform}`}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              )
            })}
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {[
              { name: 'About', href: '#about' },
              { name: 'Skills', href: '#skills' },
              { name: 'Projects', href: '#projects' },
              { name: 'Blog', href: '/blog' },
              { name: 'Contact', href: '#contact' },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors duration-200 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg hover:bg-purple-700 hover:shadow-xl transition-all duration-200"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>

          {/* Copyright */}
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            <p>
              © {new Date().getFullYear()} {siteConfig.author.name}. All rights reserved.
            </p>
            <p className="mt-1">
              Built with{' '}
              <span className="text-purple-600 dark:text-purple-400">♥</span> using{' '}
              <Link
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Next.js
              </Link>{' '}
              and{' '}
              <Link
                href="https://tailwindcss.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                Tailwind CSS
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}