import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  base: "./", // works from any path, including a GitHub Pages subfolder
  plugins: [react()],
})
