import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/AppShell'
import { DocsShell } from '@/components/DocsShell'
import { ComponentDocPage } from '@/guide/components/ComponentDocPage'
import { GuideOverview } from '@/guide/components/GuideOverview'
import { GuidePage } from '@/guide/components/GuidePage'
import { InlineAlert, ConfirmProvider, EmptyState, ToastProvider, KernProvider } from '@wavexzore/kern-ui'
import { HomePage } from '@/pages/HomePage'
import { pageRoutes } from '@/routes/pages'

const legacySlugs: Record<string, string> = {
  button: 'trigger', field: 'form-field', input: 'text-field', textarea: 'text-area', select: 'combo-box',
  'multi-select': 'multi-combo-box', 'async-select': 'async-combo-box', checkbox: 'check-box', radio: 'radio-group',
  switch: 'toggle-switch', 'date-picker': 'date-field', 'data-table': 'record-table', 'bulk-bar': 'bulk-action-bar',
  'row-actions': 'row-action-menu', tag: 'status-tag', alert: 'inline-alert', dialog: 'modal', tabs: 'tab-set',
  'file-dropzone': 'file-drop-zone',
}

export function App() {
  const [locale, setLocale] = useState(() => localStorage.getItem('kern-locale') ?? 'zh-CN')
  useEffect(() => {
    document.documentElement.lang = locale
    const fn = () => setLocale(localStorage.getItem('kern-locale') ?? 'zh-CN')
    window.addEventListener('kern-locale', fn)
    return () => window.removeEventListener('kern-locale', fn)
  }, [locale])
  return (
    <KernProvider locale={locale}>
      <ToastProvider>
        <ConfirmProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<DocsShell />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/guide" element={<GuideOverview />} />
                <Route path="/guide/components" element={<GuideOverview />} />
                {Object.entries(legacySlugs).map(([oldSlug, nextSlug]) => <Route key={oldSlug} path={`/guide/components/${oldSlug}`} element={<Navigate to={`/guide/components/${nextSlug}`} replace />} />)}
                <Route path="/guide/components/:slug" element={<ComponentDocPage />} />
                <Route path="/guide/:slug" element={<GuidePage />} />
              </Route>
              <Route element={<AppShell />}>
                {pageRoutes.filter(([path]) => path !== '/').map(([path, el]) => <Route key={path} path={path} element={el} />)}
                <Route path="*" element={<div className="kern-content"><EmptyState kind="404" title="404" description="页面不存在" action={<InlineAlert tone="info">检查地址</InlineAlert>} /></div>} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ConfirmProvider>
      </ToastProvider>
    </KernProvider>
  )
}
