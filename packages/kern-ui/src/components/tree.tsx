import { useState } from 'react'

export type TreeNode = { id: string; label: string; children?: TreeNode[]; disabled?: boolean }
export type TreeProps = { nodes: TreeNode[]; label: string; expanded?: string[]; defaultExpanded?: string[]; onExpandChange?: (ids: string[]) => void; selected?: string; onSelect?: (id: string) => void }
export function Tree({ nodes, label, expanded, defaultExpanded = [], onExpandChange, selected, onSelect }: TreeProps) {
  const [inner, setInner] = useState(defaultExpanded)
  const open = expanded ?? inner
  const toggle = (id: string) => {
    const next = open.includes(id) ? open.filter((x) => x !== id) : [...open, id]
    if (expanded === undefined) setInner(next)
    onExpandChange?.(next)
  }
  const render = (list: TreeNode[], depth: number) => (
    <ul className="kern-tree__list" role="group">
      {list.map((node) => {
        const hasChildren = !!node.children?.length
        const isOpen = open.includes(node.id)
        return (
          <li key={node.id} className="kern-tree__node" role="treeitem" aria-expanded={hasChildren ? isOpen : undefined} aria-selected={selected === node.id} aria-disabled={node.disabled || undefined} data-depth={depth}>
            <div className="kern-tree__row">
              {hasChildren ? <button type="button" className="kern-tree__toggle" aria-label={isOpen ? `收起 ${node.label}` : `展开 ${node.label}`} onClick={() => toggle(node.id)}>{isOpen ? '▾' : '▸'}</button> : <span className="kern-tree__spacer" />}
              <button type="button" className="kern-tree__label" disabled={node.disabled} onClick={() => onSelect?.(node.id)}>{node.label}</button>
            </div>
            {hasChildren && isOpen ? render(node.children!, depth + 1) : null}
          </li>
        )
      })}
    </ul>
  )
  return <div className="kern-tree" role="tree" aria-label={label}>{render(nodes, 0)}</div>
}
