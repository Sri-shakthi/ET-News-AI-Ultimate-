import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(async () => {
  const plugins = [react()]

  if (process.env.BASE44_ENABLED === 'true') {
    const { base44 } = await import('@base44/vite-plugin')
    plugins.unshift(
      base44({
        // Support for legacy code that imports the base44 SDK with @/integrations, @/entities, etc.
        // can be removed if the code has been updated to use the new SDK imports from @base44/sdk
        legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
        hmrNotifier: true,
        navigationNotifier: true,
        analyticsTracker: true,
        visualEditAgent: true
      })
    )
  }

  return {
    // Keep Vite startup output visible (incl. the local URL).
    // Set `VITE_LOG_LEVEL=error` if you want to suppress it.
    logLevel: process.env.VITE_LOG_LEVEL || 'info',
    resolve: {
      alias: {
        '@': path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'src')
      }
    },
    plugins
  }
})
