import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    // 全局配置
    globals: true,
    // 工作区配置 - 支持多项目不同环境
    projects: [
      // Vue 组件库 - 浏览器环境
      {
        test: {
          name: 'components',
          root: './packages/components',
          include: ['**/*.{test,spec}.{ts,js,vue}', '__test__/**/*.{test,spec}.{ts,js,vue}'],
          environment: 'browser',
          setupFiles: [],
          browser: {
            enabled: true,
            provider: 'playwright',
            name: 'chromium',
            headless: true,
          },
        },
      },
      // 工具方法库 - Node 环境
      {
        test: {
          name: 'utils',
          root: './packages/utils',
          include: ['**/*.{test,spec}.{ts,js}', '__test__/**/*.{test,spec}.{ts,js}'],
          environment: 'node',
        },
      },
    ],
    // 覆盖率配置
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['packages/components/src/**', 'packages/utils/src/**'],
      exclude: ['**/node_modules/**', '**/dist/**', '**/*.d.ts'],
    },
  },
})
