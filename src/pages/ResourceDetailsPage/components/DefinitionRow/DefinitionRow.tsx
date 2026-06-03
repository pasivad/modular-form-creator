import type { DefinitionRowProps } from './DefinitionRow.types'
import { RowItem, RowLabel, RowValue } from './DefinitionRow.styles'

function DefinitionRow({ label, value, wide }: DefinitionRowProps) {
  return (
    <RowItem $wide={wide}>
      <RowLabel>{label}</RowLabel>
      <RowValue>{value}</RowValue>
    </RowItem>
  )
}

export default DefinitionRow
