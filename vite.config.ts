import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Freeze date-driven content at build time so it matches the sitemap and feeds.
    __CONTENT_AS_OF__: JSON.stringify(process.env.CONTENT_AS_OF || new Date().toISOString()),
  },
  publicDir: 'public',
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor:  ['react', 'react-dom', 'react-router-dom'],
          motion:  ['framer-motion'],
          icons:   ['lucide-react'],
          forms:   ['react-hook-form', 'zod', '@hookform/resolvers'],
          utils:   ['react-hot-toast', 'react-meta-seo', 'clsx'],
          fonts:   ['@fontsource/plus-jakarta-sans', '@fontsource/inter'],
        }
      }
    },
    // Ensure public assets are copied correctly
    copyPublicDir: true
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'framer-motion',
      'lucide-react',
      'react-hook-form',
      'react-hot-toast',
      'react-meta-seo',
      'clsx',
    ]
  },
  server: {
    host: true, // Allow external connections
    port: 5173,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
    ],
    cors: {
      origin: [
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:5173'
      ],
      credentials: true
    }
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
    ]
  }
})
