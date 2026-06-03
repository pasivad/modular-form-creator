import { useCallback, useEffect, useState } from 'react'
import { resourcesApi } from '../api/resources'
import type { Resource } from '../types/resource'

export function useResource(id: string | undefined) {
  const [resource, setResource] = useState<Resource | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    if (!id) return

    const controller = new AbortController()

    resourcesApi
      .get(id, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
        setResource(data)
        setError(null)
        setLoading(false)
      })
      .catch((err: Error) => {
        if (controller.signal.aborted) return
        setResource(null)
        setError(err)
        setLoading(false)
      })

    return () => {
      controller.abort()
    }
  }, [id, refreshCount])

  const refresh = useCallback(() => setRefreshCount((n) => n + 1), [])

  const updateResource = useCallback((next: Resource) => {
    setResource(next)
    setError(null)
    setLoading(false)
  }, [])

  const status = loading ? 'loading' : error ? 'error' : 'ready'

  return {
    resource,
    status,
    error,
    refresh,
    setResource: updateResource,
  }
}
