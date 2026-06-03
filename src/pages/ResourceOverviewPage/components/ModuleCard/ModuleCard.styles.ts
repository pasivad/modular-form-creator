import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Card } from '../../../../design-system'

export const Shell = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
`

export const Badges = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs};
`

export const Description = styled.p`
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 13px;
`

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
`

export const NavLink = styled(Link)<{ $disabled: boolean }>`
  color: ${({ theme, $disabled }) =>
    $disabled ? theme.colors.inkMuted : theme.colors.primary};
  font-weight: 600;
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  pointer-events: ${({ $disabled }) => ($disabled ? 'none' : 'auto')};
`
