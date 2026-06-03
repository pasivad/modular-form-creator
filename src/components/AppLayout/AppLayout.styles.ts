import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const Shell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

export const TopBar = styled.header`
  display: flex;
  align-items: center;
  padding: ${({ theme }) => `${theme.spacing.md} ${theme.spacing.xl}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
`

export const Brand = styled(Link)`
  font-family: ${({ theme }) => theme.typography.heading};
  font-weight: 600;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.inkStrong};
`

export const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.spacing.xl} ${theme.spacing.lg}`};
`
