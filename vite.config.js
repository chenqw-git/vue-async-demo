import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import legacy from '@vitejs/plugin-legacy'

export default defineConfig({
  base: 'https://cdn.com/your-project/', // 替换为你的 CDN 地址
  plugins: [
    vue(),
    legacy({
      targets: ['defaults', 'not IE 11'], // 指定要兼容的目标浏览器范围，这里表示使用 browserslist 默认配置但排除了 IE11
      renderModernChunks: false
    })
  ],
})
