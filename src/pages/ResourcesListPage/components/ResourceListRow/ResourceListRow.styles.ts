import styled from 'styled-components'
import { Card } from '../../../../design-system'

export const RowCard = styled(Card)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
`

export const RowMain = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  cursor: pointer;
  outline: none;

  &:focus-visible {
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.primary};
    border-radius: ${({ theme }) => theme.radii.sm};
  }
`

export const RowTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  flex-wrap: wrap;
`

export const RowTitle = styled.h3`
  font-size: 18px;
`

export const RowMeta = styled.div`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 13px;
`

export const RowActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs};
`
