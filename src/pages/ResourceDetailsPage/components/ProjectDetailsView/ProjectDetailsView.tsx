import { DefinitionRow } from '../DefinitionRow'
import type { ProjectDetailsViewProps } from './ProjectDetailsView.types'

function ProjectDetailsView({ data }: ProjectDetailsViewProps) {
  return (
    <>
      <DefinitionRow label="Project name" value={data.projectName || '—'} />
      <DefinitionRow label="Budget" value={data.budget || '—'} />
      <DefinitionRow label="Category" value={data.category || '—'} />
      <DefinitionRow
        label="Team members"
        value={data.options.length ? data.options.join(', ') : '—'}
        wide
      />
    </>
  )
}

export default ProjectDetailsView
