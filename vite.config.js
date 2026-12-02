
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/ssjc-admin-client/',
  plugins: [
    vue(),
    tailwindcss()
  ]
})
