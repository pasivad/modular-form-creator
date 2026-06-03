import { Badge } from '../../design-system'
import type { StatusBadgeProps } from './StatusBadge.types'

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge variant={status === 'completed' ? 'success' : 'info'}>
      {status === 'completed' ? 'Completed' : 'Draft'}
    </Badge>
  )
}

export default StatusBadge
