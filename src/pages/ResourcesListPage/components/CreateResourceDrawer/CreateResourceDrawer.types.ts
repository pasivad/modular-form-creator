import type { Resource } from '../../../../types/resource'

export interface CreateResourceDrawerProps {
  isOpen: boolean
  onClose(): void
  onCreated(resource: Resource): void
}
