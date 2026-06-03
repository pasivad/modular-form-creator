import { Outlet } from 'react-router-dom'
import { Brand, Main, Shell, TopBar } from './AppLayout.styles'

function AppLayout() {
  return (
    <Shell>
      <TopBar>
        <Brand to="/resources">Resources</Brand>
      </TopBar>
      <Main>
        <Outlet />
      </Main>
    </Shell>
  )
}

export default AppLayout
