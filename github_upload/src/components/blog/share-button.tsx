'use client'

import { Share2 } from 'lucide-react'

interface ShareButtonProps {
  title: string
  text: string
  url: string
  className?: string
  variant?: 'default' | 'secondary'
}

export function ShareButton({ title, text, url, className = '', variant = 'default' }: ShareButtonProps) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title,
        text,
        url,
      })
    } else {
      navigator.clipboard.writeText(url)
      // You could add a toast notification here
    }
  }

  const baseClasses = variant === 'secondary'
    ? 'btn-secondary'
    : 'inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 dark:text-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-xl transition-colors'

  return (
    <button
      onClick={handleShare}
      className={`${baseClasses} ${className}`}
    >
      <Share2 className="w-4 h-4" />
      <span className="ml-2">Share</span>
    </button>
  )
}