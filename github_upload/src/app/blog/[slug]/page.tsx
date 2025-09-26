import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ShareButton } from '@/components/blog/share-button'
import { getPostData, getAllPostSlugs } from '@/lib/blog'
import { formatDate } from '@/lib/utils'

interface Props {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const posts = getAllPostSlugs()
  return posts.map((post) => ({
    slug: post.params.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostData(params.slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} - Pavel Tagiev`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  }
}

export default async function BlogPost({ params }: Props) {
  const post = await getPostData(params.slug)

  if (!post) {
    notFound()
  }

  const shareUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/blog/${params.slug}`
  const shareText = `Check out "${post.title}" by ${post.author}`

  return (
    <main className="min-h-screen">
      <Header />

      <article className="pt-24 pb-16">
        <div className="container-custom max-w-4xl">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>

          {/* Post header */}
          <header className="mb-12">
            {post.featured && (
              <span className="inline-flex items-center px-3 py-1 text-sm font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 rounded-full mb-4">
                Featured Post
              </span>
            )}

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {post.title}
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              {post.description}
            </p>

            {/* Meta information */}
            <div className="flex flex-wrap items-center gap-6 text-gray-500 dark:text-gray-400 mb-6">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.date)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{post.readingTime}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>By {post.author}</span>
              </div>
            </div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 text-sm font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 rounded-full"
                  >
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Share button */}
            <ShareButton
              title={post.title}
              text={shareText}
              url={shareUrl}
            />
          </header>

          {/* Post content */}
          <div
            className="prose prose-lg prose-purple dark:prose-dark max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Post footer */}
          <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-300 mb-2">
                  Written by {post.author}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Published on {formatDate(post.date)}
                </p>
              </div>

              <div className="flex space-x-4">
                <ShareButton
                  title={post.title}
                  text={shareText}
                  url={shareUrl}
                  variant="secondary"
                />
              </div>
            </div>
          </footer>
        </div>
      </article>

      <Footer />
    </main>
  )
}