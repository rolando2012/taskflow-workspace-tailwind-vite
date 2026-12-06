import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    base: '/taskflow-workspace-tailwind-vite/',
    plugins: [
        tailwindcss(),
    ],
})
