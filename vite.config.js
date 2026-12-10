import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

// Version tag for the CV link, taken from the PDF's contents, so browsers
// always fetch the latest CV after it changes.
const cvVersion = createHash('sha1')
  .update(readFileSync('public/Ngoh-Rodney-Amah-CV.pdf'))
  .digest('hex')
  .slice(0, 8)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: { __CV_VERSION__: JSON.stringify(cvVersion) },
})
