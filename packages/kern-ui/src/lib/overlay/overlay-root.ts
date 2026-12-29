const ROOT_ID = 'kern-overlay-root'

/** 浮层统一挂载点：与 #root 同级，运行期惰性创建，SSR 安全。 */
export function ensureOverlayRoot(): HTMLElement | null {
  if (typeof document === 'undefined') return null
  const existing = document.getElementById(ROOT_ID)
  if (existing) return existing
  const root = document.createElement('div')
  root.id = ROOT_ID
  document.body.appendChild(root)
  return root
}
