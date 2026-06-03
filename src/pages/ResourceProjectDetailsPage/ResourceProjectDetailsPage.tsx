import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../../design-system'
import { useResource } from '../../hooks/useResource'
import { isBasicInfoComplete } from '../../utils/resource'
import { PageHeader } from '../../components/PageHeader'
import { LoadingState } from '../../components/LoadingState'
import { ErrorState } from '../../components/ErrorState'
import { EmptyState } from '../../components/EmptyState'
import { ProjectDetailsForm } from './components/ProjectDetailsForm'
import { LockedActions } from './ResourceProjectDetailsPage.styles'

function ResourceProjectDetailsPage() {
  const { resourceId } = useParams<{ resourceId: string }>()
  const navigate = useNavigate()
  const { resource, status, error, setResource } = useResource(resourceId)

  if (status === 'loading') return <LoadingState />
  if (status === 'error' || !resource)
    return <ErrorState message={error?.message ?? 'Could not load resource'} />

  const back = () => navigate(`/resources/${resource.resourceId}`)
  const isCompleted = resource.status === 'completed'
  const basicComplete = isBasicInfoComplete(resource.basicInfo)

  if (!isCompleted && !basicComplete) {
    return (
      <>
        <PageHeader
          title="Project Details"
          subtitle="Basic Info has to be done first."
          actions={
            <Button type="button" variant="ghost" onClick={back}>
              Back
            </Button>
          }
        />
        <EmptyState message="Complete Basic Info before editing this module." />
        <LockedActions>
          <Button
            type="button"
            onClick={() => navigate(`/resources/${resource.resourceId}/basic-info`)}
          >
            Go to Basic Info
          </Button>
        </LockedActions>
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Project Details"
        subtitle={
          isCompleted
            ? 'Changes are kept locally until you save from the overview.'
            : undefined
        }
        actions={
          <Button type="button" variant="ghost" onClick={back}>
            Back
          </Button>
        }
      />
      <ProjectDetailsForm
        key={resource._id}
        resource={resource}
        onSaved={(updated) => {
          setResource(updated)
          navigate(`/resources/${updated.resourceId}`)
        }}
        onLocalSave={back}
        onCancel={back}
      />
    </>
  )
}

export default ResourceProjectDetailsPage
