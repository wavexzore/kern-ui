import { Command } from 'cmdk'
import { useEffect, useState, type ReactNode } from 'react'
import { useKern } from '../provider'
import { Modal } from './modal'
import { ensureOverlayRoot } from '../lib/overlay/overlay-root'

export type PaletteItem = { id: string; label: string; group: string; keywords?: string[]; icon?: ReactNode; onSelect: () => void }
export type CommandPaletteProps = { open: boolean; onOpenChange: (v: boolean) => void; items: PaletteItem[]; label: string; loading?: boolean; placeholder?: string; onSelect?: (item: PaletteItem) => void }

export function CommandPalette({ open, onOpenChange, items, label, loading, placeholder, onSelect }: CommandPaletteProps) {
  const { labels } = useKern()
  useEffect(() => { if (open) document.body.dataset.palette = 'open'; else delete document.body.dataset.palette }, [open])
  const capped = items.slice(0, 20)
  const groups = [...new Set(capped.map((i) => i.group))]
  return (
    <Modal open={open} onOpenChange={onOpenChange} title={label} size="lg" footer={<><span>{capped.length} / {items.length}</span><span>↑↓</span><span>Enter · Esc</span></>}>
      <Command shouldFilter>
        <Command.Input className="kern-palette__input" placeholder={placeholder ?? labels.noResults} autoFocus aria-label={label} />
        <Command.List className="kern-palette__list" aria-busy={loading || undefined}>
          {loading ? <Command.Loading>{labels.loading}…</Command.Loading> : null}
          <Command.Empty className="kern-form-field__hint">{labels.noResults}</Command.Empty>
          {groups.map((g) => (
            <Command.Group key={g} heading={g} className="kern-palette__group">
              {capped.filter((i) => i.group === g).slice(0, 8).map((i) => (
                <Command.Item key={i.id} value={`${i.label} ${(i.keywords ?? []).join(' ')}`} className="kern-palette__item" onSelect={() => { (onSelect ?? ((x: PaletteItem) => x.onSelect()))(i); onOpenChange(false) }}>
                  {i.icon}{i.label}
                </Command.Item>
              ))}
            </Command.Group>
          ))}
        </Command.List>
      </Command>
    </Modal>
  )
}

export function useCommandPalette(initial = false) {
  const [open, setOpen] = useState(initial)
  return { open, setOpen }
}
