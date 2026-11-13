import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import path from 'node:path';

// `npm run build`         → 일반 정적 빌드 (Vercel/Netlify 배포용)
// `npm run build:single`  → 모든 JS/CSS를 index.html 하나로 인라인 (미리보기 공유용)
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  build: mode === 'single' ? { outDir: 'dist-single' } : undefined,
}));
