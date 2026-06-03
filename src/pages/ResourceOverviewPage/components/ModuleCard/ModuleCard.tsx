import { Badge } from '../../../../design-system'
import type { ModuleCardProps } from './ModuleCard.types'
import { Badges, Description, Footer, Header, NavLink, Shell } from './ModuleCard.styles'

function ModuleCard({
  resource,
  moduleKey,
  title,
  description,
  complete,
  locked,
  pendingEdits,
}: ModuleCardProps) {
  return (
    <Shell variant="outline">
      <Header>
        <h3>{title}</h3>
        <Badges>
          {pendingEdits && <Badge variant="warning">Unsaved</Badge>}
          {complete ? (
            <Badge variant="success">Complete</Badge>
          ) : (
            <Badge variant="neutral">Incomplete</Badge>
          )}
        </Badges>
      </Header>
      <Description>{description}</Description>
      <Footer>
        <NavLink
          to={`/resources/${resource.resourceId}/${moduleKey}`}
          $disabled={locked}
          aria-disabled={locked}
          onClick={(event) => {
            if (locked) event.preventDefault()
          }}
        >
          {locked ? 'Locked' : resource.status === 'completed' ? 'Edit' : 'Open'} →
        </NavLink>
      </Footer>
    </Shell>
  )
}

export default ModuleCard
