import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the built site work from any folder or sub-path on a host
export default defineConfig({
  plugins: [react()],
  base: './',
  assetsInclude: ['**/*.mp3', '**/*.m4a', '**/*.mp4'],
})
