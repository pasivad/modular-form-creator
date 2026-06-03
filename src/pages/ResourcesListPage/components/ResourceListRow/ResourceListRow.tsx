import { Badge, IconButton } from '../../../../design-system'
import { StatusBadge } from '../../../../components/StatusBadge'
import type { ResourceListRowProps } from './ResourceListRow.types'
import {
  RowActions,
  RowCard,
  RowMain,
  RowMeta,
  RowTitle,
  RowTitleRow,
} from './ResourceListRow.styles'

function ResourceListRow({ resource, deleting, onOpen, onDelete }: ResourceListRowProps) {
  return (
    <RowCard variant="outline">
      <RowMain onClick={onOpen} role="button" tabIndex={0}>
        <RowTitleRow>
          <RowTitle>{resource.name}</RowTitle>
          <Badge variant="neutral">#{resource.resourceId}</Badge>
          <StatusBadge status={resource.status} />
        </RowTitleRow>
        <RowMeta>
          Owner: {resource.basicInfo.owner || '—'} • Project:{' '}
          {resource.projectDetails.projectName || '—'}
        </RowMeta>
      </RowMain>
      <RowActions>
        <IconButton
          type="button"
          variant="ghost"
          disabled={deleting}
          onClick={(event) => {
            event.stopPropagation()
            onDelete()
          }}
        >
          🗑
        </IconButton>
      </RowActions>
    </RowCard>
  )
}

export default ResourceListRow
