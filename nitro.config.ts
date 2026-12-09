import process from 'node:process'
import { defineConfig } from 'nitro'

export default defineConfig({
  serverDir: './',
  experimental: {
    tasks: true,
  },
  // GitHub Actions invokes the task itself.
  scheduledTasks: process.env.GITHUB_ACTIONS === 'true'
    ? {}
    : { '30 */2 * * *': ['attendance'] },
  runtimeConfig: {
    tokens: '',
    notificationUrls: '',
    maxRetries: '3',
    nitro: {
      envPrefix: 'SKLAND_',
    },
  },
  rolldownConfig: {
    output: {
      codeSplitting: {
        groups: [
          {
            name: 'unstorage',
            test: /node_modules\/unstorage\/dist\/drivers\/(?!redis)/,
          },
          {
            name: 'unstorage-drivers-redis',
            test: /node_modules\/unstorage\/dist\/drivers\/redis/,
          },
        ],
      },
    },
  },
})
