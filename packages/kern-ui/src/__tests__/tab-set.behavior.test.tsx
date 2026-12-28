import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { TabSet } from '../index'

const items = [
  { value: 'day', label: '日', content: <p>日内容</p> },
  { value: 'week', label: '周', content: <p>周内容</p> },
]

test('moves selection with arrow keys', async () => {
  const user = userEvent.setup()
  render(<TabSet ariaLabel="粒度" items={items} />)
  const day = screen.getByRole('tab', { name: '日' })
  const week = screen.getByRole('tab', { name: '周' })
  await user.click(day)
  await user.keyboard('{ArrowRight}')
  expect(week).toHaveAttribute('aria-selected', 'true')
  expect(screen.getByText('周内容')).toBeVisible()
})

test('keepMounted preserves hidden panel content', async () => {
  const user = userEvent.setup()
  render(<TabSet ariaLabel="粒度" items={items} keepMounted />)
  expect(screen.getByText('周内容')).toBeInTheDocument()
  await user.click(screen.getByRole('tab', { name: '周' }))
  const dayPanel = screen.getByText('日内容').closest('[role=tabpanel]')
  expect(dayPanel).toHaveAttribute('hidden')
  expect(dayPanel).not.toBeVisible()
})
