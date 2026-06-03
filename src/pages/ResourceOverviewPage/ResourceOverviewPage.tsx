import { useCallback, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge, Button } from '../../design-system'
import { ApiError } from '../../api/client'
import { resourcesApi } from '../../api/resources'
import { useResource } from '../../hooks/useResource'
import { useEditBuffer } from '../../state/useEditBuffer'
import {
  canProvision,
  isBasicInfoComplete,
  isProjectDetailsComplete,
} from '../../utils/resource'
import { PageHeader } from '../../components/PageHeader'
import { LoadingState } from '../../components/LoadingState'
import { ErrorState } from '../../components/ErrorState'
import { StatusBadge } from '../../components/StatusBadge'
import { ModuleCard } from './components/ModuleCard'
import {
  ActionCard,
  ActionText,
  ModuleGrid,
  SubmitActions,
} from './ResourceOverviewPage.styles'

function ResourceOverviewPage() {
  const { resourceId } = useParams<{ resourceId: string }>()
  const navigate = useNavigate()
  const { resource, status, error, setResource } = useResource(resourceId)
  const { getBuffer, clear } = useEditBuffer()
  const [provisioning, setProvisioning] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  const handleProvision = useCallback(async () => {
    if (!resource) return
    setProvisioning(true)
    setActionError(null)
    try {
      const updated = await resourcesApi.provision(resource.resourceId)
      setResource(updated)
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Provisioning failed'
      setActionError(message)
    } finally {
      setProvisioning(false)
    }
  }, [resource, setResource])

  const handleSubmitLocal = useCallback(async () => {
    if (!resource) return
    const buffer = getBuffer(resource._id)
    if (!buffer) return

    setSubmitting(true)
    setActionError(null)
    try {
      const updated = await resourcesApi.replace(resource.resourceId, {
        name: (buffer.basicInfo ?? resource.basicInfo).resourceName,
        basicInfo: buffer.basicInfo ?? resource.basicInfo,
        projectDetails: buffer.projectDetails ?? resource.projectDetails,
      })
      setResource(updated)
      clear(resource._id)
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Failed to save changes'
      setActionError(message)
    } finally {
      setSubmitting(false)
    }
  }, [resource, getBuffer, clear, setResource])

  const handleDiscardLocal = useCallback(() => {
    if (!resource) return
    if (!window.confirm('Discard local edits?')) return
    clear(resource._id)
  }, [resource, clear])

  if (status === 'loading') return <LoadingState />
  if (status === 'error' || !resource)
    return <ErrorState message={error?.message ?? 'Could not load resource'} />

  const buffer = getBuffer(resource._id)
  const hasLocalEdits = Boolean(buffer?.basicInfo || buffer?.projectDetails)
  const basicComplete = isBasicInfoComplete(resource.basicInfo)
  const projectComplete = isProjectDetailsComplete(resource.projectDetails)
  const provisionEligible = canProvision(resource)
  const isCompleted = resource.status === 'completed'

  return (
    <>
      <PageHeader
        title={resource.name}
        meta={
          <>
            <Badge variant="neutral">#{resource.resourceId}</Badge>
            <StatusBadge status={resource.status} />
          </>
        }
        subtitle={
          isCompleted
            ? 'Module edits stay local until you save below.'
            : 'Complete both modules, then provision.'
        }
        actions={
          <>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate(`/resources/${resource.resourceId}/details`)}
            >
              Details
            </Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/resources')}>
              Back
            </Button>
          </>
        }
      />
      {actionError && <ErrorState message={actionError} />}
      <ModuleGrid>
        <ModuleCard
          resource={resource}
          moduleKey="basic-info"
          title="Basic Info"
          description="Name, owner, contact details."
          complete={basicComplete}
          locked={false}
          pendingEdits={Boolean(buffer?.basicInfo)}
        />
        <ModuleCard
          resource={resource}
          moduleKey="project-details"
          title="Project Details"
          description={
            isCompleted
              ? 'Budget, category, team.'
              : basicComplete
                ? 'Budget, category, team.'
                : 'Finish Basic Info first.'
          }
          complete={projectComplete}
          locked={!isCompleted && !basicComplete}
          pendingEdits={Boolean(buffer?.projectDetails)}
        />
      </ModuleGrid>
      {!isCompleted ? (
        <ActionCard variant="elevated">
          <ActionText>
            <h3>Provision</h3>
            <p>Marks the resource as completed. Both modules need to be done.</p>
          </ActionText>
          <Button
            type="button"
            disabled={!provisionEligible || provisioning}
            state={provisionEligible ? 'normal' : 'locked'}
            onClick={handleProvision}
          >
            {provisioning ? 'Provisioning...' : 'Provision'}
          </Button>
        </ActionCard>
      ) : (
        <ActionCard variant="elevated">
          <ActionText>
            <h3>Save local edits</h3>
            <p>
              {hasLocalEdits
                ? 'Push your module changes to the server.'
                : 'No local edits yet.'}
            </p>
          </ActionText>
          <SubmitActions>
            <Button
              type="button"
              variant="ghost"
              disabled={!hasLocalEdits || submitting}
              onClick={handleDiscardLocal}
            >
              Discard
            </Button>
            <Button
              type="button"
              disabled={!hasLocalEdits || submitting}
              onClick={handleSubmitLocal}
            >
              {submitting ? 'Saving...' : 'Save changes'}
            </Button>
          </SubmitActions>
        </ActionCard>
      )}
    </>
  )
}

export default ResourceOverviewPage
