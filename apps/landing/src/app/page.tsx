import type { Metadata } from 'next'
import { AmbientBackdrop } from '@/components/layout/AmbientBackdrop'
import { About } from '@/components/sections/About'
import { BlogEntry } from '@/components/sections/BlogEntry'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { getLatestBlogModulePosts } from '@/lib/blog-posts'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://zhouzi.icu',
  },
}

export default function HomePage() {
  const latestPosts = getLatestBlogModulePosts()

  return (
    <>
      <AmbientBackdrop />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <BlogEntry posts={latestPosts} />
      <Contact />
    </>
  )
}
