import { useState } from 'react'
import { Button, CheckboxGroup, Input, Select } from '../../../../design-system'
import { ApiError } from '../../../../api/client'
import { resourcesApi } from '../../../../api/resources'
import { useEditBuffer } from '../../../../state/useEditBuffer'
import {
  CATEGORY_OPTIONS,
  TEAM_MEMBER_OPTIONS,
  type ProjectDetails,
} from '../../../../types/resource'
import { hasErrors, validators, type FieldErrors } from '../../../../utils/validation'
import { ErrorState } from '../../../../components/ErrorState'
import type { ProjectDetailsFormProps } from './ProjectDetailsForm.types'
import { FormActions, FormCard, FormGrid, FullWidth } from './ProjectDetailsForm.styles'

type Errors = FieldErrors<ProjectDetails>

function validateProjectDetails(data: ProjectDetails): Errors {
  return {
    projectName: validators.projectName(data.projectName),
    budget: validators.budget(data.budget),
    category: validators.category(data.category),
    options: validators.teamMembers(data.options),
  }
}

function ProjectDetailsForm({
  resource,
  onSaved,
  onLocalSave,
  onCancel,
}: ProjectDetailsFormProps) {
  const { getBuffer, setProjectDetails } = useEditBuffer()
  const isCompleted = resource.status === 'completed'
  const buffer = getBuffer(resource._id)
  const saved =
    isCompleted && buffer?.projectDetails
      ? buffer.projectDetails
      : resource.projectDetails

  const [formValues, setFormValues] = useState<ProjectDetails>({
    ...saved,
    options: [...saved.options],
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [dirty, setDirty] = useState(false)

  const handleChange = <K extends keyof ProjectDetails>(
    key: K,
    value: ProjectDetails[K],
  ) => {
    setFormValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    setDirty(true)
  }

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateProjectDetails(formValues)
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors)
      return
    }

    const payload: ProjectDetails = {
      projectName: formValues.projectName.trim(),
      budget: formValues.budget.trim(),
      category: formValues.category,
      options: formValues.options,
    }

    if (isCompleted) {
      setProjectDetails(resource._id, payload)
      onLocalSave()
      return
    }

    setSubmitting(true)
    setSubmitError(null)
    try {
      const updated = await resourcesApi.updateProjectDetails(
        resource.resourceId,
        payload,
      )
      onSaved(updated)
    } catch (err) {
      setSubmitError(
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Save failed',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {submitError && <ErrorState message={submitError} />}

      <FormCard variant="outline">
        <form onSubmit={handleSubmit} noValidate>
          <FormGrid>
            <Input
              label="Project name"
              value={formValues.projectName}
              onChange={(event) => handleChange('projectName', event.target.value)}
              error={errors.projectName}
              disabled={submitting}
            />
            <Input
              label="Budget"
              inputMode="numeric"
              value={formValues.budget}
              onChange={(event) => handleChange('budget', event.target.value)}
              error={errors.budget}
              disabled={submitting}
            />
            <Select
              label="Category"
              value={formValues.category}
              onChange={(event) => handleChange('category', event.target.value)}
              error={errors.category}
              options={[
                { value: '', label: 'Select...' },
                ...CATEGORY_OPTIONS.map((option) => ({
                  value: option.value,
                  label: option.label,
                })),
              ]}
              disabled={submitting}
            />
            <FullWidth>
              <CheckboxGroup
                label="Team members"
                options={[...TEAM_MEMBER_OPTIONS]}
                value={formValues.options}
                onChange={(next) => handleChange('options', next)}
                error={errors.options}
                disabled={submitting}
              />
            </FullWidth>
          </FormGrid>

          <FormActions>
            <Button
              type="button"
              variant="ghost"
              disabled={submitting}
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting || !dirty}>
              {isCompleted ? 'Save locally' : submitting ? 'Saving...' : 'Save'}
            </Button>
          </FormActions>
        </form>
      </FormCard>
    </>
  )
}

export default ProjectDetailsForm
