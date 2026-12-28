import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect } from 'react'
import { clampPage } from '../lib/stable-sort'
import { useKern } from '../provider'

export type PaginationProps = { page: number; pageSize: number; total: number; onPageChange: (p: number) => void; onPageSizeChange?: (s: number) => void; pageSizes?: number[]; 'aria-label': string }
export function Pagination({ page, pageSize, total, onPageChange, onPageSizeChange, pageSizes = [10, 20, 50, 100], ...aria }: PaginationProps) {
  const { labels } = useKern()
  const totalPages = Math.ceil(total / pageSize)
  const safe = clampPage(page, totalPages)
  useEffect(() => { if (page !== safe) onPageChange(safe) }, [page, safe, onPageChange])
  const nums: Array<number | '…'> = []
  if (totalPages <= 7) for (let i = 1; i <= totalPages; i++) nums.push(i)
  else {
    const left = Math.max(page - 1, 2); const right = Math.min(page + 1, totalPages - 1)
    nums.push(1); if (left > 2) nums.push('…'); for (let i = left; i <= right; i++) nums.push(i); if (right < totalPages - 1) nums.push('…'); nums.push(totalPages)
  }
  return (
    <nav className="kern-pagination" aria-label={aria['aria-label']}>
      <span className="kern-pagination__info">{labels.total(total)}</span>
      <button type="button" className="kern-pagination__btn" aria-label={labels.previousPage} disabled={safe <= 1} onClick={() => onPageChange(safe - 1)}><ChevronLeft size={14} /></button>
      {nums.map((n, i) => n === '…' ? <span key={`e${i}`}>…</span> : <button key={n} type="button" className="kern-pagination__btn" aria-label={labels.page(n)} aria-current={n === safe ? 'page' : undefined} onClick={() => onPageChange(n)}>{n}</button>)}
      <button type="button" className="kern-pagination__btn" aria-label={labels.nextPage} disabled={safe >= totalPages} onClick={() => onPageChange(safe + 1)}><ChevronRight size={14} /></button>
      {onPageSizeChange ? <select className="kern-native-select" value={pageSize} onChange={(e) => onPageSizeChange(Number(e.target.value))} aria-label="page size">{pageSizes.map((s) => <option key={s} value={s}>{s}</option>)}</select> : null}
    </nav>
  )
}
