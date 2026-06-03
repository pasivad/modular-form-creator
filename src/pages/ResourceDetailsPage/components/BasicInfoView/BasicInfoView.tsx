import { DefinitionRow } from '../DefinitionRow'
import type { BasicInfoViewProps } from './BasicInfoView.types'

function BasicInfoView({ data }: BasicInfoViewProps) {
  return (
    <>
      <DefinitionRow label="Resource name" value={data.resourceName || '—'} />
      <DefinitionRow label="Owner" value={data.owner || '—'} />
      <DefinitionRow label="Email" value={data.email || '—'} />
      <DefinitionRow label="Priority" value={data.priority || '—'} />
      <DefinitionRow label="Description" value={data.description || '—'} wide />
    </>
  )
}

export default BasicInfoView
