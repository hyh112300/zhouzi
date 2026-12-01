import * as path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from '@rspress/core'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  base: '/blog/',
  outDir: 'dist',
  root: path.join(__dirname, 'docs'),
  title: '肘子博客',
  description: '前端工程、AI 应用实践与技术沉淀。',
  lang: 'zh',
  icon: '/rspress-icon.png',
  logo: '/rspress-icon.png',
  logoHref: '/',
  logoText: '肘子',
  route: {
    cleanUrls: true,
    exclude: ['components/**'],
  },
  sitemap: {
    siteUrl: 'https://zhouzi.icu/blog',
  },
  builderConfig: {
    html: {
      template: path.join(__dirname, 'index.html'),
    },
  },
  llms: true,
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/hyh112300/zhouzi',
      },
    ],
    editLink: {
      docRepoBaseUrl:
        'https://github.com/hyh112300/zhouzi/tree/main/apps/blog/docs',
    },
    footer: {
      message: '© 2026 Zhouzi · 京ICP备2026025149号',
    },
    enableContentAnimation: true,
    enableScrollToTop: true,
  },
  globalStyles: path.join(__dirname, 'tailwind.css'),
})
