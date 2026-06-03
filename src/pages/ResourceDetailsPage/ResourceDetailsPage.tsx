import { useNavigate, useParams } from 'react-router-dom'
import { Badge, Button } from '../../design-system'
import { useResource } from '../../hooks/useResource'
import { useEditBuffer } from '../../state/useEditBuffer'
import {
  isBasicInfoComplete,
  isProjectDetailsComplete,
} from '../../utils/resource'
import { PageHeader } from '../../components/PageHeader'
import { LoadingState } from '../../components/LoadingState'
import { ErrorState } from '../../components/ErrorState'
import { StatusBadge } from '../../components/StatusBadge'
import { BasicInfoView } from './components/BasicInfoView'
import { ProjectDetailsView } from './components/ProjectDetailsView'
import {
  DefinitionList,
  SectionCard,
  SectionHeader,
  Sections,
} from './ResourceDetailsPage.styles'

function ResourceDetailsPage() {
  const { resourceId } = useParams<{ resourceId: string }>()
  const navigate = useNavigate()
  const { resource, status, error } = useResource(resourceId)
  const { getBuffer } = useEditBuffer()

  if (status === 'loading') return <LoadingState />
  if (status === 'error' || !resource)
    return <ErrorState message={error?.message ?? 'Could not load resource'} />

  const buffer = getBuffer(resource._id)
  const showLocalEdits =
    resource.status === 'completed' &&
    Boolean(buffer?.basicInfo || buffer?.projectDetails)

  const basicInfo = showLocalEdits
    ? (buffer?.basicInfo ?? resource.basicInfo)
    : resource.basicInfo
  const projectDetails = showLocalEdits
    ? (buffer?.projectDetails ?? resource.projectDetails)
    : resource.projectDetails

  return (
    <>
      <PageHeader
        title={`${resource.name} – details`}
        meta={
          <>
            <Badge variant="neutral">#{resource.resourceId}</Badge>
            <StatusBadge status={resource.status} />
            {showLocalEdits && (
              <Badge variant="warning">Includes unsaved edits</Badge>
            )}
          </>
        }
        subtitle={
          showLocalEdits
            ? 'Some fields reflect local edits that are not saved yet.'
            : undefined
        }
        actions={
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate(`/resources/${resource.resourceId}`)}
          >
            Back
          </Button>
        }
      />

      <Sections>
        <SectionCard variant="outline">
          <SectionHeader>
            <h3>Basic Info</h3>
            <Badge variant={isBasicInfoComplete(basicInfo) ? 'success' : 'neutral'}>
              {isBasicInfoComplete(basicInfo) ? 'Complete' : 'Incomplete'}
            </Badge>
          </SectionHeader>
          <DefinitionList>
            <BasicInfoView data={basicInfo} />
          </DefinitionList>
        </SectionCard>

        <SectionCard variant="outline">
          <SectionHeader>
            <h3>Project Details</h3>
            <Badge
              variant={isProjectDetailsComplete(projectDetails) ? 'success' : 'neutral'}
            >
              {isProjectDetailsComplete(projectDetails) ? 'Complete' : 'Incomplete'}
            </Badge>
          </SectionHeader>
          <DefinitionList>
            <ProjectDetailsView data={projectDetails} />
          </DefinitionList>
        </SectionCard>
      </Sections>
    </>
  )
}

export default ResourceDetailsPage
