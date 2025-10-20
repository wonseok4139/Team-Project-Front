import react from "@vitejs/plugin-react"
import path from "path"
import { defineConfig } from "vite"

import { dirname } from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react()
	],
	resolve: {
    alias: {
      // 경로 별칭 설정
      "@": path.resolve(__dirname, "src"),
    },
  },
	server: {
    proxy: {
      "/dev": {
        target: "http://localhost:8080",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/dev/, ""),
      },
      "/v1": {
        target: "https://openapi.naver.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/v1/, ""),
      },
    },
  }
})
