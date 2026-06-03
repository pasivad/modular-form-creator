import styled from 'styled-components'

export const RowItem = styled.div<{ $wide?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 2px;
  grid-column: ${({ $wide }) => ($wide ? '1 / -1' : 'auto')};
`

export const RowLabel = styled.dt`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 13px;
`

export const RowValue = styled.dd`
  margin: 0;
  color: ${({ theme }) => theme.colors.inkStrong};
  font-size: 15px;
  white-space: pre-wrap;
`
