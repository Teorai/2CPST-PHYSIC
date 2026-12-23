import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      workbox: {
        navigateFallbackDenylist: [/^\/content\//, /\.(?:pdf|jpe?g|png|webp)$/i]
      },
      manifest: {
        name: 'Physique • 2CPS',
        short_name: 'Physique',
        description: 'Révision de physique, contenu de démonstration',
        theme_color: '#090e1b',
        background_color: '#090e1b',
        display: 'standalone',
        start_url: '/',
        icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
      }
    })
  ],
  test: { environment: 'node' }
})
