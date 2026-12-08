import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // 빌드 결과를 어느 경로(GitHub Pages 하위 경로 등)에 올려도 그대로 동작하게 상대 경로로 만든다.
  base: './',
  plugins: [react()],
  resolve: {
    // '@/...'는 src 폴더를 가리킨다(tsconfig의 paths와 같게 맞춘다).
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
