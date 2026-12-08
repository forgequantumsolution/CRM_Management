import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The shared antd chunk (~245 KB gzipped) is expected; the limit keeps the warning meaningful for app code.
    chunkSizeWarningLimit: 800,
    rolldownOptions: {
      output: {
        // Keep heavy vendor libs in their own cacheable chunks.
        codeSplitting: {
          groups: [
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
})
