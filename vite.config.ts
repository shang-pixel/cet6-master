import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'lucide-react'],
          'vocab-bank': [
            './src/data/vocabPart1.ts',
            './src/data/vocabPart2.ts',
            './src/data/vocabPart3.ts',
            './src/data/vocabPart4.ts',
            './src/data/vocabPart5.ts',
            './src/data/vocabPart6.ts',
          ],
          'study-bank': [
            './src/data/listening.ts',
            './src/data/translations.ts',
            './src/data/translationsExtra.ts',
            './src/data/paragraphTranslations.ts',
            './src/data/essaysPart1.ts',
            './src/data/essaysPart2.ts',
            './src/data/essaysPart3.ts',
          ],
        },
      },
    },
  },
});
