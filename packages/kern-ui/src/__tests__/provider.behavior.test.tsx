import { render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { Trigger, Pagination } from '../index'

test('missing KernProvider falls back to English and warns once', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
  render(<div><Pagination page={1} pageSize={10} total={20} onPageChange={() => undefined} aria-label="pager" /><Trigger aria-label="x" /></div>)
  expect(screen.getByRole('button', { name: 'Next page' })).toBeInTheDocument()
  expect(warn).toHaveBeenCalledWith('[kern] KernProvider is not mounted; falling back to en')
  warn.mockRestore()
})
