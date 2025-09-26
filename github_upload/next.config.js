/** @type {import('next').NextConfig} */
const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  experimental: {
    mdxRs: false,
  },
  transpilePackages: ['framer-motion'],
  images: {
    unoptimized: true,
  },
  // Optimized for Netlify deployment
  output: 'export',
  trailingSlash: true,
  distDir: 'out',
}

module.exports = withMDX(nextConfig)