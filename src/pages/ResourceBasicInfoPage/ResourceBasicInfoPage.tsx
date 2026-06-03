import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../../design-system'
import { useResource } from '../../hooks/useResource'
import { PageHeader } from '../../components/PageHeader'
import { LoadingState } from '../../components/LoadingState'
import { ErrorState } from '../../components/ErrorState'
import { BasicInfoForm } from './components/BasicInfoForm'

function ResourceBasicInfoPage() {
  const { resourceId } = useParams<{ resourceId: string }>()
  const navigate = useNavigate()
  const { resource, status, error, setResource } = useResource(resourceId)

  if (status === 'loading') return <LoadingState />
  if (status === 'error' || !resource)
    return <ErrorState message={error?.message ?? 'Could not load resource'} />

  const back = () => navigate(`/resources/${resource.resourceId}`)

  return (
    <>
      <PageHeader
        title="Basic Info"
        subtitle={
          resource.status === 'completed'
            ? 'Changes are kept locally until you save from the overview.'
            : undefined
        }
        actions={
          <Button type="button" variant="ghost" onClick={back}>
            Back
          </Button>
        }
      />
      <BasicInfoForm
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

export default ResourceBasicInfoPage
