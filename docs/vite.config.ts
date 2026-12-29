import path from 'node:path'
import mdx from '@mdx-js/rollup'
import react from '@vitejs/plugin-react'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { defineConfig } from 'vitest/config'
import type { PluginOption } from 'vite'

export default defineConfig({
  plugins: [
    { enforce: 'pre', ...mdx({ providerImportSource: '@mdx-js/react', jsxImportSource: 'react', remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }]] }) } as PluginOption,
    react(),
  ],
  resolve: { alias: { '@': path.resolve(__dirname, 'src'), '@examples': path.resolve(__dirname, 'examples'), '@wavexzore/kern-ui': path.resolve(__dirname, '../packages/kern-ui/src') } },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
          if (/node_modules\/(@radix-ui\/|cmdk\/|react-day-picker\/|recharts\/|qrcode\.react\/)/.test(id)) return 'kern-vendor'
          return 'vendor'
        },
      },
    },
  },
  optimizeDeps: { include: ['@mdx-js/react'] },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: true,
    globals: true,
  },
})
