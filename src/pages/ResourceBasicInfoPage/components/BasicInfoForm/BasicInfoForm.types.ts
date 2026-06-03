import type { Resource } from '../../../../types/resource'

export interface BasicInfoFormProps {
  resource: Resource
  onSaved(resource: Resource): void
  onLocalSave(): void
  onCancel(): void
}
