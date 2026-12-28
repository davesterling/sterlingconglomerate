// Writes every page as real HTML so its content is readable without JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render, routes } from '../.ssr/entry-server.js'

const origin = 'https://sterlingconglomerate.com'
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const paths = routes.filter((r) => !r.path.includes(':'))

for (const r of [...paths, { ...routes.at(-1), path: '/404' }]) {
  const { title, description } = r.meta
  const url = origin + (r.path === '/' ? '/' : r.path)
  const head = `<link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Sterling Conglomerate LLC">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">`
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(description))
    .replace('<!--head-->', () => head)
  const body = await render(r.path)
  writeFileSync(`dist${r.path === '/' ? '/index' : r.path}.html`, html.replace('<!--app-->', () => body))
}

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((r) => `  <url><loc>${origin}${r.path}</loc></url>`).join('\n')}
</urlset>
`)
rmSync('.ssr', { recursive: true })
console.log(`prerendered ${paths.length + 1} pages`)
