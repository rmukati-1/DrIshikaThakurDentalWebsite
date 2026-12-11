import { defineConfig } from 'vite'
import path from 'path'
import fs from 'fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

// Writes one HTML file per page (dist/<page>/index.html) with that page's
// own title, description and a short text summary inside #root, so search
// engines see real content before JavaScript runs. React replaces the summary
// as soon as the app loads.
function seoPages() {
  const esc = (s: string) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))
  const setMeta = (html: string, attr: string, key: string, value: string) => {
    const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`)
    if (!re.test(html)) console.warn(`[seo-pages] meta ${key} not found`)
    return html.replace(re, `<meta ${attr}="${key}" content="${esc(value)}" />`)
  }
  return {
    name: 'seo-pages',
    apply: 'build' as const,
    async closeBundle() {
      const { SEO_PAGES, CLINIC_NAP } = await import('./src/app/seoPages.js')
      const dist = path.resolve(__dirname, 'dist')
      const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
      const nav = SEO_PAGES.map((p: any) => `<li><a href="${p.path}">${esc(p.h1)}</a></li>`).join('')
      for (const page of SEO_PAGES as any[]) {
        const url = CLINIC_NAP.site + (page.path === '/' ? '/' : page.path)
        let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
        html = setMeta(html, 'name', 'description', page.description)
        html = setMeta(html, 'property', 'og:title', page.title)
        html = setMeta(html, 'property', 'og:description', page.description)
        html = setMeta(html, 'property', 'og:url', url)
        html = setMeta(html, 'name', 'twitter:title', page.title)
        html = setMeta(html, 'name', 'twitter:description', page.description)
        html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)
        const summary =
          `<div style="max-width:720px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif;color:#111d33">` +
          `<p><a href="/">${esc(CLINIC_NAP.name)}</a></p>` +
          `<h1>${esc(page.h1)}</h1>` +
          page.intro.map((t: string) => `<p>${esc(t)}</p>`).join('') +
          `<h2>Visit us</h2><p>${esc(CLINIC_NAP.name)} · ${esc(CLINIC_NAP.doctor)}<br>${esc(CLINIC_NAP.address)}<br>` +
          `Phone / WhatsApp: <a href="${CLINIC_NAP.phoneHref}">${esc(CLINIC_NAP.phone)}</a><br>${esc(CLINIC_NAP.hours)}</p>` +
          `<h2>Treatments</h2><ul>${nav}</ul></div>`
        html = html.replace('<div id="root"></div>', `<div id="root">${summary}</div>`)
        const outDir = page.path === '/' ? dist : path.join(dist, page.path)
        fs.mkdirSync(outDir, { recursive: true })
        fs.writeFileSync(path.join(outDir, 'index.html'), html)
        // Also /treatments/rct.html, so the page is found without a trailing slash
        if (page.path !== '/') fs.writeFileSync(path.join(dist, page.path + '.html'), html)
      }
      console.log(`[seo-pages] wrote ${SEO_PAGES.length} pages`)
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    seoPages(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
