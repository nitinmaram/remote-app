import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remoteApp",
      filename: "remoteEntry.js",
      exposes: {
        "./Header": "./src/Header.jsx",
        "./Card": "./src/Card.jsx",
        "./Button": "./src/Button.jsx",
      },
      shared: ["react", "react-dom"],
      // 👇 This is critical for ESM-based federation
      manifest: true,
    }),
  ],
  build: {
    target: "esnext",
    modulePreload: false,
  },
  server: {
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
})
