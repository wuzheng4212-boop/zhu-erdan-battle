import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// 产物是一个自包含的 dist/index.html（脚本、样式、图片全内嵌），
// 双击本地文件即可离线运行，也可以直接放到任意静态网站上。
export default defineConfig({
  base: './',
  plugins: [viteSingleFile()],
  build: {
    target: 'es2017',
    cssTarget: 'chrome61',
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: { port: 5188, strictPort: true },
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
} as any);
