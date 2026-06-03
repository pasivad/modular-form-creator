import type { ErrorStateProps } from './ErrorState.types'
import { Notice } from './ErrorState.styles'

function ErrorState({ message }: ErrorStateProps) {
  return (
    <Notice variant="outline" role="alert">
      {message}
    </Notice>
  )
}

export default ErrorState
