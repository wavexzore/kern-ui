const componentMd = {
  'zh-CN': import.meta.glob('../../zh-CN/component/*.mdx'),
  en: import.meta.glob('../../en/component/*.mdx'),
}
const guideMd = {
  'zh-CN': import.meta.glob('../../zh-CN/guide/*.mdx'),
  en: import.meta.glob('../../en/guide/*.mdx'),
}

export async function loadComponentDoc(locale: string, slug: string) {
  const fallback = locale.startsWith('zh') ? 'zh-CN' : 'en'
  const altLocale = fallback === 'zh-CN' ? 'en' : 'zh-CN'
  const load = componentMd[fallback][`../../${fallback}/component/${slug}.mdx`] ?? componentMd[altLocale][`../../${altLocale}/component/${slug}.mdx`]
  if (!load) return null
  if (!componentMd[fallback][`../../${fallback}/component/${slug}.mdx`]) console.warn(`[kern] missing ${fallback} doc for ${slug}`)
  return (await load()) as { default: React.ComponentType }
}

export async function loadGuide(locale: string, slug: string) {
  const fallback = locale.startsWith('zh') ? 'zh-CN' : 'en'
  const altLocale = fallback === 'zh-CN' ? 'en' : 'zh-CN'
  const load = guideMd[fallback][`../../${fallback}/guide/${slug}.mdx`] ?? guideMd[altLocale][`../../${altLocale}/guide/${slug}.mdx`]
  if (!load) return null
  return (await load()) as { default: React.ComponentType }
}
