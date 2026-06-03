import styled from 'styled-components'
import { Card } from '../../design-system'

export const Notice = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.inkMuted};
`
