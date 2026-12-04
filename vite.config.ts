import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `--mode preview` emits one self-contained HTML file for sharing.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'preview' ? [viteSingleFile()] : [])],
  build: { outDir: mode === 'preview' ? 'dist-preview' : 'dist' },
  preview: {
    allowedHosts: ['4173-ikfgzf683uegvggig2piu-551c2b5c.us5.manus.computer'],
  },
}))
