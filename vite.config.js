import { build, defineConfig } from 'vite'
import { mkdtempSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// Compile the React template with Vite, keeping React out of the client bundle.
async function renderPage() {
  const outDir = mkdtempSync('node_modules/.portfolio-')
  try {
    await build({
      configFile: false,
      esbuild: { jsx: 'automatic' },
      logLevel: 'error',
      build: { ssr: 'src/render.jsx', outDir, copyPublicDir: false },
    })
    const page = await import(pathToFileURL(outDir + '/render.js').href)
    return page.render()
  } finally {
    rmSync(outDir, { recursive: true, force: true })
  }
}

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  plugins: [
    {
      name: 'portfolio-html',
      async transformIndexHtml(html, { server }) {
        const markup = server
          ? (await server.ssrLoadModule('/src/render.jsx')).render()
          : await renderPage()
        return html.replace('<!--portfolio-->', () => markup)
      },
      handleHotUpdate({ file, server }) {
        if (file.endsWith('.jsx')) {
          server.ws.send({ type: 'full-reload' })
          return []
        }
      },
    },
  ],
})
