import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  define: {
    __APP_VERSION__: JSON.stringify('1.0.0'),
  },
})
