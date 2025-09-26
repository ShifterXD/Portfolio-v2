'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { MapPin, Calendar, Coffee } from 'lucide-react'
import { siteConfig } from '@/data/site'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
}

export function About() {
  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-900/50">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="container-custom"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Get to know me better - my background, interests, and what drives me as a developer
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <motion.div variants={itemVariants} className="order-2 lg:order-1">
            <div className="relative">
              <div className="relative w-full max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 rounded-3xl rotate-6 opacity-20"></div>
                <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-2 shadow-xl">
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-700">
                    {/* TODO: Replace with actual photo */}
                    <div className="flex items-center justify-center h-full">
                      <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-4xl font-bold text-white">
                          {siteConfig.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                    {/* Uncomment when you have a photo */}
                    {/* <Image
                      src={siteConfig.author.avatar}
                      alt={siteConfig.author.name}
                      fill
                      className="object-cover"
                      priority
                    /> */}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div variants={itemVariants} className="order-1 lg:order-2">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Hello! I'm {siteConfig.author.name}
                </h3>
                <div className="prose prose-lg dark:prose-dark text-gray-600 dark:text-gray-300">
                  <p>
                    I'm Pavel Tagiev (Shifter), an 18-year-old full-stack developer passionate about building
                    products that are both lightweight and powerful. Currently based in Stuttgart while
                    finishing my Greek high-school studies, I craft modern web apps, bots, and automation
                    systems for solopreneurs. My stack centers on Next.js, TypeScript, Tailwind CSS, and
                    Supabase, with Framer Motion for polish and n8n for workflow automation.
                  </p>
                  <p>
                    What drives me is the blend of performance, accessibility, and design that feels effortless
                    to use. I thrive on fast shipping and iteration, using tools like Cursor and Claude to push
                    ideas into reality.
                  </p>
                  <p>
                    Outside of coding, I'm drawn to European culture, design systems, and the challenge of
                    shaping micro-SaaS ideas into products that matter. Sports and esports fuel my competitive
                    edge — and my philosophy is simple: build, learn, share, repeat.
                  </p>
                </div>
              </div>

              {/* Quick facts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {siteConfig.author.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Age</p>
                    <p className="font-medium text-gray-900 dark:text-white">18 years old</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 sm:col-span-2">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <Coffee className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Fun fact</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Most of my early projects were coded on the train rides to school — laptop on my knees, ideas in motion.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}