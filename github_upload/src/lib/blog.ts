import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'
import readingTime from 'reading-time'
import type { BlogPost } from '@/types'

const postsDirectory = path.join(process.cwd(), 'content/blog')

export function getSortedPostsData(): BlogPost[] {
  // Get file names under /content/blog
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      // Remove ".mdx" from file name to get slug
      const slug = fileName.replace(/\.mdx$/, '')

      // Read markdown file as string
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')

      // Use gray-matter to parse the post metadata section
      const matterResult = matter(fileContents)

      // Calculate reading time
      const readingStats = readingTime(fileContents)

      return {
        slug,
        content: matterResult.content,
        readingTime: readingStats.text,
        title: matterResult.data.title || 'Untitled',
        description: matterResult.data.description || '',
        date: matterResult.data.date || new Date().toISOString(),
        tags: matterResult.data.tags || [],
        featured: matterResult.data.featured || false,
        image: matterResult.data.image || null,
        author: matterResult.data.author || 'Author',
      } as BlogPost
    })

  // Sort posts by date
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1
    } else {
      return -1
    }
  })
}

export function getAllPostSlugs() {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const fileNames = fs.readdirSync(postsDirectory)
  return fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      return {
        params: {
          slug: fileName.replace(/\.mdx$/, ''),
        },
      }
    })
}

export async function getPostData(slug: string): Promise<BlogPost | null> {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`)

  if (!fs.existsSync(fullPath)) {
    return null
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8')

  // Use gray-matter to parse the post metadata section
  const matterResult = matter(fileContents)

  // Use remark to convert markdown into HTML string
  const processedContent = await remark()
    .use(html)
    .process(matterResult.content)
  const contentHtml = processedContent.toString()

  // Calculate reading time
  const readingStats = readingTime(fileContents)

  return {
    slug,
    content: contentHtml,
    readingTime: readingStats.text,
    title: matterResult.data.title || 'Untitled',
    description: matterResult.data.description || '',
    date: matterResult.data.date || new Date().toISOString(),
    tags: matterResult.data.tags || [],
    featured: matterResult.data.featured || false,
    image: matterResult.data.image || null,
    author: matterResult.data.author || 'Author',
  }
}

export function getFeaturedPosts(): BlogPost[] {
  const allPosts = getSortedPostsData()
  return allPosts.filter(post => post.featured).slice(0, 3)
}

export function getPostsByTag(tag: string): BlogPost[] {
  const allPosts = getSortedPostsData()
  return allPosts.filter(post => post.tags.includes(tag))
}

export function getAllTags(): string[] {
  const allPosts = getSortedPostsData()
  const tags = new Set<string>()

  allPosts.forEach(post => {
    post.tags.forEach(tag => tags.add(tag))
  })

  return Array.from(tags).sort()
}