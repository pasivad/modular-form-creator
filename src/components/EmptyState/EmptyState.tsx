import type { EmptyStateProps } from './EmptyState.types'
import { Notice } from './EmptyState.styles'

function EmptyState({ message }: EmptyStateProps) {
  return <Notice variant="outline">{message}</Notice>
}

export default EmptyState
