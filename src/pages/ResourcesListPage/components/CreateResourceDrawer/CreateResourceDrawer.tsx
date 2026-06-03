import { useState } from 'react'
import { Button, Drawer, Input } from '../../../../design-system'
import { ApiError } from '../../../../api/client'
import { resourcesApi } from '../../../../api/resources'
import { validators } from '../../../../utils/validation'
import type { CreateResourceDrawerProps } from './CreateResourceDrawer.types'
import { Actions, Body } from './CreateResourceDrawer.styles'

function CreateResourceDrawer({ isOpen, onClose, onCreated }: CreateResourceDrawerProps) {
  const [name, setName] = useState('')
  const [nameError, setNameError] = useState<string>()
  const [creating, setCreating] = useState(false)

  const handleCreate = async () => {
    const validationError = validators.resourceName(name)
    if (validationError) {
      setNameError(validationError)
      return
    }

    setCreating(true)
    setNameError(undefined)
    try {
      const created = await resourcesApi.create(name.trim())
      onCreated(created)
    } catch (err) {
      setNameError(
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Create failed',
      )
    } finally {
      setCreating(false)
    }
  }

  return (
    <Drawer
      title="Create resource"
      isOpen={isOpen}
      onClose={() => {
        if (!creating) onClose()
      }}
    >
      <Body>
        <Input
          label="Resource name"
          placeholder="e.g. Q4 onboarding kit"
          value={name}
          onChange={(event) => {
            setNameError(undefined)
            setName(event.target.value)
          }}
          error={nameError}
          disabled={creating}
        />
        <Actions>
          <Button type="button" variant="ghost" disabled={creating} onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleCreate}
            disabled={creating || !name.trim()}
          >
            {creating ? 'Creating...' : 'Create'}
          </Button>
        </Actions>
      </Body>
    </Drawer>
  )
}

export default CreateResourceDrawer
