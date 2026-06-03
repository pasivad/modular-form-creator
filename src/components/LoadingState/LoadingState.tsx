import type { LoadingStateProps } from './LoadingState.types'
import { Notice } from './LoadingState.styles'

function LoadingState({ label = 'Loading...' }: LoadingStateProps) {
  return (
    <Notice variant="outline" role="status">
      {label}
    </Notice>
  )
}

export default LoadingState
