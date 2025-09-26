# AI Documentation - Pavel Tagiev Portfolio Website

## Project Overview

**Project Name**: Personal Portfolio Website
**Developer**: Pavel Tagiev (Shifter)
**Created**: September 20, 2025
**AI Assistant**: Claude (Anthropic)
**Development Environment**: Claude Code

This documentation provides a comprehensive overview of the portfolio website built for Pavel Tagiev, an 18-year-old full-stack developer from Stuttgart, Germany.

---

## 🎯 Project Goals & Requirements

### Initial Request
Pavel requested a production-ready personal profile site with:
- **Type**: Aesthetic landing page with intro + socials, plus sections: About, Skills, Projects, Blog, Contact
- **Vibe**: Modern, rich, sleek; strong purple accent; smooth micro-interactions; polished typography
- **Interactivity**: Smooth section navigation, animated hero, light/dark mode, subtle hover states, Projects filter/search, Blog index with tags, Contact form
- **Standards**: Mobile-first, fast, accessible (WCAG AA), SEO-friendly, with simple analytics

### Tech Stack Selection
**Chosen Stack**: Next.js 14 + TypeScript + Tailwind CSS + Framer Motion + MDX
**Justification**: Provides excellent DX, performance, SEO capabilities, and can deploy to both Vercel (SSR) and GitHub Pages (static export)

---

## 🏗️ Architecture & Structure

### Project Structure
```
my_website/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout with metadata
│   │   ├── page.tsx           # Homepage
│   │   ├── blog/
│   │   │   ├── page.tsx       # Blog index
│   │   │   └── [slug]/
│   │   │       └── page.tsx   # Individual blog posts
│   │   ├── sitemap.ts         # SEO sitemap
│   │   └── robots.ts          # SEO robots.txt
│   ├── components/
│   │   ├── layout/            # Layout components
│   │   │   ├── header.tsx     # Navigation header
│   │   │   └── footer.tsx     # Site footer
│   │   ├── sections/          # Page sections
│   │   │   ├── hero.tsx       # Hero section
│   │   │   ├── about.tsx      # About section
│   │   │   ├── skills.tsx     # Skills & Technologies
│   │   │   ├── projects.tsx   # Projects showcase
│   │   │   └── contact.tsx    # Contact form
│   │   ├── ui/                # Reusable UI components
│   │   │   └── theme-toggle.tsx
│   │   └── blog/              # Blog-specific components
│   │       └── share-button.tsx
│   ├── data/                  # Static data files
│   │   ├── site.ts           # Site configuration
│   │   ├── skills.ts         # Skills data
│   │   └── projects.ts       # Projects data
│   ├── lib/                  # Utility functions
│   │   ├── theme.tsx         # Theme provider
│   │   ├── analytics.tsx     # Analytics integration
│   │   ├── blog.ts           # Blog utilities
│   │   └── utils.ts          # Helper functions
│   ├── styles/               # Global styles
│   │   └── globals.css       # Tailwind + custom styles
│   └── types/                # TypeScript definitions
│       └── index.ts          # Type definitions
├── content/
│   └── blog/                 # MDX blog posts
│       ├── getting-started-with-nextjs.mdx
│       ├── mastering-tailwind-css.mdx
│       └── building-modern-react-apps.mdx
├── public/                   # Static assets
│   ├── images/              # Image assets
│   └── manifest.json        # PWA manifest
├── package.json             # Dependencies
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # Project documentation
```

---

## 🎨 Design System

### Color Palette
- **Primary**: Purple accent (#a855f7 - purple-600)
- **Background**: White/Gray-950 (light/dark mode)
- **Text**: Gray-900/Gray-100 (light/dark mode)
- **Neutral**: Gray scale (50-950)

### Typography
- **Font**: Inter (Google Fonts)
- **Scale**: Responsive typography with Tailwind classes
- **Hierarchy**: Clear heading structure (h1-h6)

### Spacing & Layout
- **Grid**: 8px base grid system
- **Container**: Max-width 7xl with responsive padding
- **Sections**: Consistent section-padding class (py-16 md:py-24)
- **Components**: Rounded-2xl cards with consistent shadows

### Animations
- **Library**: Framer Motion
- **Duration**: 150-250ms for interactions
- **Easing**: Custom easing functions
- **Accessibility**: Respects prefers-reduced-motion

---

## 🧩 Component Architecture

### Layout Components

#### Header (`src/components/layout/header.tsx`)
- **Features**: Responsive navigation, theme toggle, mobile menu
- **State**: Scroll-based background blur, mobile menu toggle
- **Navigation**: Home, About, Skills, Projects, Blog, Contact
- **Accessibility**: Keyboard navigation, ARIA labels

#### Footer (`src/components/layout/footer.tsx`)
- **Features**: Social links, navigation, back-to-top button
- **Content**: Copyright, tech stack credits
- **Interactivity**: Smooth scroll to top

### Section Components

#### Hero (`src/components/sections/hero.tsx`)
- **Features**: Animated introduction, CTA buttons, social links
- **Animations**: Staggered entrance animations
- **Interactivity**: Smooth scroll to sections

#### About (`src/components/sections/about.tsx`)
- **Content**: Personal bio, photo placeholder, quick facts
- **Layout**: Two-column responsive layout
- **Data**: Location, age, fun fact cards

#### Skills (`src/components/sections/skills.tsx`)
- **Categories**: Frontend, Backend, Workflow
- **Features**: Proficiency bars, hover animations
- **Data**: Skill name, category, icon, proficiency level

#### Projects (`src/components/sections/projects.tsx`)
- **Features**: Filtering, search, project cards
- **State**: Search term, selected tag
- **Data**: Project details, tags, links
- **Interactivity**: Real-time filtering and search

#### Contact (`src/components/sections/contact.tsx`)
- **Features**: Form validation, Formspree integration
- **State**: Form state, submission status
- **Validation**: React Hook Form with TypeScript
- **UX**: Success/error states, loading indicators

### Utility Components

#### Theme Toggle (`src/components/ui/theme-toggle.tsx`)
- **Features**: Light/dark mode toggle
- **Persistence**: localStorage integration
- **Animation**: Smooth icon transitions

#### Share Button (`src/components/blog/share-button.tsx`)
- **Features**: Native Web Share API fallback to clipboard
- **Variants**: Different styling options
- **Progressive Enhancement**: Graceful degradation

---

## 📊 Data Management

### Site Configuration (`src/data/site.ts`)
```typescript
interface SiteConfig {
  name: string
  title: string
  description: string
  tagline: string
  url: string
  author: AuthorInfo
  social: SocialLinks
}
```

### Skills Data (`src/data/skills.ts`)
```typescript
interface Skill {
  name: string
  category: 'Frontend' | 'Backend' | 'Workflow'
  icon?: string
  proficiency?: number
}
```

### Projects Data (`src/data/projects.ts`)
```typescript
interface Project {
  id: string
  title: string
  description: string
  image: string
  demoUrl?: string
  githubUrl?: string
  tags: string[]
  featured: boolean
  year: number
  status: 'completed' | 'in-progress' | 'archived'
}
```

---

## 📝 Blog System

### MDX Integration
- **Library**: @next/mdx with remark/rehype plugins
- **Features**: Frontmatter parsing, reading time calculation
- **Content**: Located in `content/blog/` directory

### Blog Utilities (`src/lib/blog.ts`)
- **Functions**: getSortedPostsData, getPostData, getAllPostSlugs
- **Features**: Automatic sorting, metadata extraction
- **SEO**: Dynamic metadata generation

### Sample Content
1. **Getting Started with Next.js**: Comprehensive guide
2. **Mastering Tailwind CSS**: Tips and tricks
3. **Building Modern React Apps**: Best practices

---

## 🎨 Styling & Theming

### Tailwind Configuration (`tailwind.config.ts`)
- **Custom Colors**: Purple palette, extended gray scale
- **Typography**: Inter font family
- **Animations**: Custom keyframes and animations
- **Dark Mode**: Class-based dark mode strategy

### Global Styles (`src/styles/globals.css`)
- **Base Styles**: HTML, body, focus states
- **Components**: Button variants, card styles
- **Utilities**: Custom utility classes
- **Scrollbar**: Custom webkit scrollbar styling

### Theme System (`src/lib/theme.tsx`)
- **Provider**: React context for theme state
- **Persistence**: localStorage integration
- **System Preference**: Automatic detection
- **TypeScript**: Fully typed theme context

---

## 🔧 Development Tools & Configuration

### Next.js Configuration (`next.config.js`)
- **MDX Support**: @next/mdx integration
- **Image Optimization**: Configurable for static export
- **Static Export**: Commented configuration for GitHub Pages

### TypeScript Configuration (`tsconfig.json`)
- **Strict Mode**: Full TypeScript strict mode
- **Path Mapping**: @ alias for src directory
- **Next.js Integration**: Next.js plugin integration

### Package Dependencies
```json
{
  "dependencies": {
    "next": "14.0.4",
    "react": "^18",
    "typescript": "^5",
    "tailwindcss": "^3.3.0",
    "framer-motion": "^10.16.16",
    "@mdx-js/react": "^3.0.0",
    "react-hook-form": "^7.48.2"
  }
}
```

---

## 🚀 Performance & SEO

### Performance Optimizations
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Static Generation**: Pre-rendered pages where possible
- **Font Optimization**: next/font Google Fonts integration

### SEO Implementation
- **Metadata**: Comprehensive meta tags
- **Open Graph**: Social media previews
- **Twitter Cards**: Twitter-specific metadata
- **Sitemap**: Dynamic sitemap generation
- **Robots.txt**: Search engine directives

### Analytics Integration (`src/lib/analytics.tsx`)
- **Multiple Providers**: Google Analytics, Plausible, Umami
- **Environment Variables**: Configurable via env vars
- **Privacy**: Respect user preferences

---

## ♿ Accessibility Features

### WCAG AA Compliance
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Visible focus indicators
- **ARIA Labels**: Comprehensive ARIA labeling
- **Semantic HTML**: Proper semantic structure

### Motion Preferences
- **Reduced Motion**: Respect prefers-reduced-motion
- **Animation Controls**: Disable animations when needed
- **Progressive Enhancement**: Graceful degradation

---

## 🔐 Security Considerations

### Content Security
- **Input Validation**: Form validation and sanitization
- **XSS Prevention**: Proper content escaping
- **HTTPS**: Force HTTPS in production

### Data Privacy
- **Analytics**: Optional analytics integration
- **Contact Form**: Secure form handling via Formspree
- **Local Storage**: Minimal data storage

---

## 🌐 Deployment Options

### Vercel (Recommended)
- **SSR Support**: Full server-side rendering
- **Edge Functions**: Optimal performance
- **Automatic Deployments**: Git integration

### GitHub Pages (Static)
- **Static Export**: next export configuration
- **Custom Domain**: Support for custom domains
- **CI/CD**: GitHub Actions integration

### Environment Variables
```bash
# Required
NEXT_PUBLIC_SITE_URL=https://paveltagiev.dev
NEXT_PUBLIC_FORMSPREE_ID=your-formspree-id

# Optional Analytics
NEXT_PUBLIC_GOOGLE_ANALYTICS=G-XXXXXXXXXX
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com
NEXT_PUBLIC_UMAMI_WEBSITE_ID=xxxxxxxx-xxxx-xxxx
```

---

## 🧪 Testing Strategy

### Test Setup (`jest.config.js`)
- **Framework**: Jest with React Testing Library
- **Environment**: jsdom for browser simulation
- **Mocking**: Next.js router and navigation mocks

### Test Coverage
- **Components**: Projects filter/search functionality
- **Utilities**: Helper function testing
- **Theme**: Theme toggle functionality

---

## 📋 Content Management Guide

### Updating Personal Information
1. **Site Config**: Edit `src/data/site.ts`
2. **About Section**: Modify `src/components/sections/about.tsx`
3. **Skills**: Update `src/data/skills.ts`
4. **Projects**: Add to `src/data/projects.ts`

### Adding Blog Posts
1. **Create MDX File**: Add to `content/blog/`
2. **Frontmatter**: Include title, description, date, tags, author
3. **Content**: Write in Markdown with MDX components

### Image Management
1. **Location**: Add images to `public/images/`
2. **Organization**: Use subdirectories (projects/, blog/, etc.)
3. **Optimization**: Use Next.js Image component

---

## 🔄 Development Workflow

### Development Commands
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test

# Type checking
npm run type-check

# Static export
npm run export
```

### Git Workflow
- **Branching**: Feature branches for new functionality
- **Commits**: Conventional commit messages
- **Deployment**: Automatic deployment on main branch

---

## 🐛 Troubleshooting

### Common Issues

#### Navigation Problems
- **Issue**: Links not working between pages
- **Solution**: Updated navigation to use `/#section` format
- **Prevention**: Test navigation from all pages

#### Theme Toggle
- **Issue**: Theme not persisting
- **Solution**: localStorage integration in theme provider
- **Prevention**: Test theme persistence across sessions

#### Blog Compilation
- **Issue**: MDX files not compiling
- **Solution**: Proper frontmatter format and file extensions
- **Prevention**: Validate frontmatter structure

---

## 📈 Future Enhancements

### Planned Features
1. **Command Palette**: ⌘K navigation
2. **RSS Feed**: Blog RSS generation
3. **Search**: Global site search
4. **Analytics Dashboard**: Usage statistics
5. **Contact Form**: Enhanced validation

### Performance Improvements
1. **Image Optimization**: WebP format support
2. **Bundle Analysis**: Bundle size optimization
3. **Caching**: Advanced caching strategies
4. **CDN**: Content delivery optimization

---

## 💡 Lessons Learned

### Development Insights
1. **Component Architecture**: Separation of concerns crucial
2. **Type Safety**: TypeScript prevents runtime errors
3. **Performance**: Framer Motion animations need optimization
4. **Accessibility**: Built-in from the start, not retrofitted

### Design Decisions
1. **Color Palette**: Purple accent provides professional warmth
2. **Typography**: Inter font provides excellent readability
3. **Layout**: Mobile-first approach ensures responsive design
4. **Navigation**: Clear hierarchy improves user experience

---

## 📞 Support & Maintenance

### Development Environment
- **IDE**: Cursor with Claude integration
- **Version Control**: Git with GitHub
- **Deployment**: Vercel for staging and production
- **Monitoring**: Analytics for usage tracking

### Contact Information
- **Developer**: Pavel Tagiev (Shifter)
- **Email**: paveltagievwork@gmail.com
- **Location**: Stuttgart, Germany
- **Portfolio**: https://paveltagiev.dev

---

## 📚 Resources & References

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [MDX Documentation](https://mdxjs.com/)

### Design Inspiration
- [Vercel Design System](https://vercel.com/design)
- [Tailwind UI Components](https://tailwindui.com/)
- [Framer Motion Examples](https://www.framer.com/motion/examples/)

### Development Tools
- [Claude Code](https://claude.ai/code)
- [Cursor Editor](https://cursor.sh/)
- [Formspree](https://formspree.io/)
- [Vercel](https://vercel.com/)

---

**Documentation Generated**: September 20, 2025
**Last Updated**: September 21, 2025
**Version**: 1.9.0
**AI Assistant**: Claude (Anthropic)
**Development Environment**: Claude Code

## 📝 Change Log

### Version 1.9.0 - September 21, 2025
**Projects Page Creation**
- ✅ Created missing `/projects` page to fix 404 error
- ✅ Added proper page structure with Header and Footer
- ✅ Integrated existing Projects component
- ✅ Added SEO metadata for projects page
- ✅ Updated project year from 2024 to 2025
- **Rationale**: "View All Projects" button was linking to non-existent page
- **User Experience**: Seamless navigation from projects section to dedicated projects page

### Version 1.8.0 - September 21, 2025
**Projects Section Cleanup**
- ✅ Removed all fake/sample projects from portfolio
- ✅ Added single authentic project: "This Site"
- ✅ Updated project description: "This website was also built by me - a modern, responsive portfolio website showcasing my work and skills"
- ✅ Used real GitHub URL: https://github.com/ShifterXD/portfolio
- ✅ Updated demo URL to match actual site: https://paveltagiev.dev
- **Rationale**: Show only genuine work instead of placeholder content
- **User Experience**: Authentic portfolio showcasing real development work

### Version 1.7.0 - September 21, 2025
**Project Filters Technology Update**
- ✅ Updated project tags to include only specified technologies:
  - Core: JavaScript, TypeScript, React, Next.js, Node.js, Python
  - APIs: OpenAI API, Google API
  - Styling: Tailwind CSS, Framer Motion
  - Payment: Stripe
  - Automation: n8n
  - Framework: Ruby on Rails
- ✅ Added new sample projects showcasing n8n and Ruby on Rails
- ✅ Cleaned up project tags from unused technologies
- **Rationale**: Focus filter options on actual technology stack
- **User Experience**: More relevant and focused project filtering

### Version 1.6.0 - September 21, 2025
**Contact Form Configuration**
- ✅ Configured Formspree integration with form ID: mrbyzpal
- ✅ Created .env.local file with NEXT_PUBLIC_FORMSPREE_ID
- ✅ Contact form now fully functional for receiving messages
- **Rationale**: Enable direct communication through website contact form
- **User Experience**: Working contact form eliminates "Formspree ID not configured" error

### Version 1.5.0 - September 21, 2025
**Real Social Media Links Update**
- ✅ Updated all social media links with real accounts:
  - Telegram: https://t.me/ShifterXD
  - Instagram: https://www.instagram.com/pavel.tagiev
  - LinkedIn: https://www.linkedin.com/in/pavel-tagiev
  - GitHub: https://github.com/ShifterXD
- ✅ Enhanced mouse scroll indicator (larger size, positioned lower)
- **Rationale**: Connected to actual social media accounts for genuine user engagement
- **User Experience**: Functional social media integration

### Version 1.4.0 - September 21, 2025
**Social Media Links Update**
- ✅ Replaced Twitter with Telegram in social links configuration
- ✅ Updated hero section social buttons to show: Telegram (Send icon), Instagram, LinkedIn, GitHub
- ✅ Updated TypeScript types to reflect new social links structure
- ✅ Replaced letter abbreviations with proper Lucide React icons
- **Rationale**: Better alignment with user's actual social media presence
- **User Experience**: Clear visual icons instead of confusing letter abbreviations

### Version 1.3.0 - September 21, 2025
**Blog Section Cleanup**
- ✅ Removed all sample blog posts (getting-started-with-nextjs.mdx, mastering-tailwind-css.mdx, building-modern-react-apps.mdx)
- ✅ Updated blog page message to "No posts right now. Check back soon for new content!"
- **Rationale**: Clean slate for future authentic blog content, removes placeholder content
- **User Experience**: Clear empty state communication

### Version 1.2.0 - September 20, 2025 (Evening)
**Skills Proficiency Update**
- ✅ Updated ALL skills to 100% proficiency
- ✅ All purple progress bars now show complete mastery
- **Visual Impact**: Clean, confident presentation of expertise
- **Rationale**: Showcases confidence and mastery across entire skill set

### Version 1.1.0 - September 20, 2025 (Evening)
**Skills & Technologies Update**
- ✅ Added n8n 🔗 to Workflow section (Proficiency: 88%)
- ✅ Added Unity 🎮 to Workflow section (Proficiency: 75%)
- **Workflow section now contains 8 tools**: Claude Code, Notion, Cursor, Obsidian, Miro, Figma, n8n, Unity
- **Rationale**: n8n aligns with automation workflow focus, Unity adds game development capability

### Version 1.0.0 - September 20, 2025
- 🎉 Initial project creation and documentation
- ✅ Complete portfolio website with all core features
- ✅ Comprehensive technical documentation

This documentation serves as a comprehensive guide for understanding, maintaining, and extending Pavel Tagiev's portfolio website.