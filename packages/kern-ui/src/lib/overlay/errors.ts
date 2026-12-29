export class OverlayError extends Error {
  constructor(message: string, readonly code: string) {
    super(message)
    this.name = 'OverlayError'
  }
}
export class PositionError extends OverlayError {
  constructor(message = 'overlay position failed') { super(message, 'POSITION') }
}
export class DismissError extends OverlayError {
  constructor(message = 'overlay dismiss failed') { super(message, 'DISMISS') }
}
export class LayerOverflow extends OverlayError {
  constructor(depth: number) { super(`overlay depth ${depth} exceeds 5`, 'LAYER_OVERFLOW') }
}
export class UnsupportedCombination extends OverlayError {
  constructor(message: string) { super(message, 'UNSUPPORTED') }
}
export class MissingLabel extends OverlayError {
  constructor(role: string) { super(`role="${role}" requires label or labelledBy`, 'MISSING_LABEL') }
}
