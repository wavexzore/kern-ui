import * as Dialog from '@radix-ui/react-dialog'
import type { TierAdapter } from '../../ports'

export const dialogAdapter: TierAdapter = {
  Root: Dialog.Root,
  Trigger: Dialog.Trigger,
  Portal: Dialog.Portal,
  Surface: Dialog.Content,
}
