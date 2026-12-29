import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode; fallback?: ReactNode }
type State = { failed: boolean }

/** 兜渲染期异常：降级为静态定位并保留内容，避免一次定位失败炸整页。 */
export class OverlayBoundary extends Component<Props, State> {
  state: State = { failed: false }
  static getDerivedStateFromError(): State { return { failed: true } }
  componentDidCatch(error: Error, info: ErrorInfo) {
    if (typeof console !== 'undefined') console.warn('[kern] overlay crashed', error.message, info.componentStack)
  }
  render() {
    if (this.state.failed) return this.props.fallback ?? null
    return this.props.children
  }
}
