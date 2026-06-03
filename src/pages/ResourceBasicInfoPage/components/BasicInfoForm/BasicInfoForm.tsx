import { useState } from 'react'
import { Button, Input, Select } from '../../../../design-system'
import { ApiError } from '../../../../api/client'
import { resourcesApi } from '../../../../api/resources'
import { useEditBuffer } from '../../../../state/useEditBuffer'
import { PRIORITY_OPTIONS, type BasicInfo } from '../../../../types/resource'
import { hasErrors, validators, type FieldErrors } from '../../../../utils/validation'
import { ErrorState } from '../../../../components/ErrorState'
import type { BasicInfoFormProps } from './BasicInfoForm.types'
import { FormActions, FormCard, FormGrid, FullWidth } from './BasicInfoForm.styles'

type Errors = FieldErrors<BasicInfo>

function validateBasicInfo(data: BasicInfo): Errors {
  return {
    owner: validators.owner(data.owner),
    email: validators.email(data.email),
    description: validators.description(data.description),
    priority: validators.priority(data.priority),
  }
}

function BasicInfoForm({ resource, onSaved, onLocalSave, onCancel }: BasicInfoFormProps) {
  const { getBuffer, setBasicInfo } = useEditBuffer()
  const isCompleted = resource.status === 'completed'
  const buffer = getBuffer(resource._id)
  const saved = isCompleted && buffer?.basicInfo ? buffer.basicInfo : resource.basicInfo

  const [formValues, setFormValues] = useState<BasicInfo>({
    ...saved,
    resourceName: resource.basicInfo.resourceName,
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [dirty, setDirty] = useState(false)

  const handleChange = <K extends keyof BasicInfo>(key: K, value: BasicInfo[K]) => {
    setFormValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    setDirty(true)
  }

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateBasicInfo(formValues)
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors)
      return
    }

    const payload: BasicInfo = {
      resourceName: resource.basicInfo.resourceName,
      owner: formValues.owner.trim(),
      email: formValues.email.trim(),
      description: formValues.description.trim(),
      priority: formValues.priority,
    }

    if (isCompleted) {
      setBasicInfo(resource._id, payload)
      onLocalSave()
      return
    }

    setSubmitting(true)
    setSubmitError(null)
    try {
      const updated = await resourcesApi.updateBasicInfo(resource.resourceId, payload)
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
              label="Resource name"
              value={formValues.resourceName}
              state="locked"
              helperText="Set at creation."
              readOnly
            />
            <Input
              label="Owner"
              value={formValues.owner}
              onChange={(event) => handleChange('owner', event.target.value)}
              error={errors.owner}
              placeholder="Jane Smith"
              disabled={submitting}
            />
            <Input
              label="Email"
              type="email"
              value={formValues.email}
              onChange={(event) => handleChange('email', event.target.value)}
              error={errors.email}
              disabled={submitting}
            />
            <Select
              label="Priority"
              value={formValues.priority}
              onChange={(event) => handleChange('priority', event.target.value)}
              error={errors.priority}
              options={[
                { value: '', label: 'Select...' },
                ...PRIORITY_OPTIONS.map((option) => ({
                  value: option.value,
                  label: option.label,
                })),
              ]}
              disabled={submitting}
            />
            <FullWidth>
              <Input
                label="Description"
                multiline
                rows={4}
                value={formValues.description}
                onChange={(event) => handleChange('description', event.target.value)}
                error={errors.description}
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

export default BasicInfoForm
