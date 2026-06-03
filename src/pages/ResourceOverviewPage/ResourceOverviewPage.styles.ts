import styled from 'styled-components'
import { Card } from '../../design-system'

export const ModuleGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`

export const ActionCard = styled(Card)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  flex-wrap: wrap;
`

export const ActionText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};

  h3 {
    font-size: 18px;
  }

  p {
    color: ${({ theme }) => theme.colors.inkMuted};
    font-size: 13px;
    max-width: 480px;
  }
`

export const SubmitActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`
