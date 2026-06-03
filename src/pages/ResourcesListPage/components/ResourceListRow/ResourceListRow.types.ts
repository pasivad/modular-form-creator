import type { Resource } from '../../../../types/resource'

export interface ResourceListRowProps {
  resource: Resource
  deleting: boolean
  onOpen(): void
  onDelete(): void
}
