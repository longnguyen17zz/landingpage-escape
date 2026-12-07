import { readFile, writeFile } from 'node:fs/promises'
import { createServer, loadEnv } from 'vite'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', mode: 'production', define: { 'import.meta.env.DEV': 'false', 'import.meta.env.PROD': 'true' } })
try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx')
  const output = new URL('../dist/', import.meta.url)
  const path = new URL('index.html', output)
  const html = await readFile(path, 'utf8')
  const configured = loadEnv('production', process.cwd(), 'VITE_').VITE_SITE_ORIGIN?.trim()
  const testOrigin = 'https://landingpage-escape.vercel.app'
  const manifest = JSON.parse(await readFile(new URL('.vite/manifest.json', output), 'utf8'))
  const markup = render().replace(/\b(src|href)="\/((?:src\/)[^"]+)"/g, (_, attribute, source) => {
    const asset = manifest[source]
    if (!asset) throw new Error(`Missing production asset for ${source}`)
    return `${attribute}="/${asset.file}"`
  })
  let page = html.replace('<!--app-html-->', () => markup)
  if (configured && configured !== testOrigin && configured !== testOrigin + '/') {
    const url = new URL(configured)
    if (url.protocol !== 'https:' || ![url.origin, url.origin + '/'].includes(configured)) {
      throw new Error('VITE_SITE_ORIGIN must be an approved HTTPS origin without a path')
    }
    const canonical = url.origin + '/'
    page = page.replace('</head>', `  <link rel="canonical" href="${canonical}">\n  <meta property="og:url" content="${canonical}">\n</head>`)
    await writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\nSitemap: ${canonical}sitemap.xml\n`)
    await writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${canonical}</loc></url></urlset>\n`)
  } else {
    page = page.replace('</head>', '  <meta name="robots" content="noindex">\n</head>')
  }
  await writeFile(path, page)
} finally {
  await vite.close()
}
