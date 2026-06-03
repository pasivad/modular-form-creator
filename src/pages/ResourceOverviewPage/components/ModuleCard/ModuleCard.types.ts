import type { Resource } from '../../../../types/resource'

export type ModuleKey = 'basic-info' | 'project-details'

export interface ModuleCardProps {
  resource: Resource
  moduleKey: ModuleKey
  title: string
  description: string
  complete: boolean
  locked: boolean
  pendingEdits: boolean
}
