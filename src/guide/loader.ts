const componentMd = import.meta.glob('./content/*/*.mdx')
const guideMd = import.meta.glob('./content/guides/*/*.mdx')

export async function loadComponentDoc(locale: string, slug: string) {
  const fallback = locale.startsWith('zh') ? 'zh-CN' : 'en'
  const key = `./content/${fallback}/${slug}.mdx`
  const alt = `./content/${fallback === 'zh-CN' ? 'en' : 'zh-CN'}/${slug}.mdx`
  const load = componentMd[key] ?? componentMd[alt]
  if (!load) return null
  if (!componentMd[key]) console.warn(`[kern] missing ${fallback} doc for ${slug}`)
  return (await load()) as { default: React.ComponentType }
}

export async function loadGuide(locale: string, slug: string) {
  const fallback = locale.startsWith('zh') ? 'zh-CN' : 'en'
  const key = `./content/guides/${fallback}/${slug}.mdx`
  const alt = `./content/guides/${fallback === 'zh-CN' ? 'en' : 'zh-CN'}/${slug}.mdx`
  const load = guideMd[key] ?? guideMd[alt]
  if (!load) return null
  return (await load()) as { default: React.ComponentType }
}
