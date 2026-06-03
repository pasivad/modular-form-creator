import type { Resource } from '../../../../types/resource'

export interface ProjectDetailsFormProps {
  resource: Resource
  onSaved(resource: Resource): void
  onLocalSave(): void
  onCancel(): void
}
