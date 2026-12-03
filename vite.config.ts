import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
const single = process.env.SINGLE === '1';
export default defineConfig({ base: './', plugins: single ? [react(), viteSingleFile()] : [react()], build: { assetsInlineLimit: 0, copyPublicDir: !single } });
