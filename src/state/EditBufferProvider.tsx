import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { BasicInfo, ProjectDetails } from '../types/resource'
import {
  EditBufferContext,
  type EditBufferContextValue,
  type ResourceBuffer,
} from './editBufferContext'

export function EditBufferProvider({ children }: { children: ReactNode }) {
  const [buffers, setBuffers] = useState<Record<string, ResourceBuffer>>({})

  const setBasicInfo = useCallback((resourceId: string, data: BasicInfo) => {
    setBuffers((prev) => ({
      ...prev,
      [resourceId]: { ...prev[resourceId], basicInfo: data },
    }))
  }, [])

  const setProjectDetails = useCallback((resourceId: string, data: ProjectDetails) => {
    setBuffers((prev) => ({
      ...prev,
      [resourceId]: { ...prev[resourceId], projectDetails: data },
    }))
  }, [])

  const clear = useCallback((resourceId: string) => {
    setBuffers((prev) => {
      if (!(resourceId in prev)) return prev
      const next = { ...prev }
      delete next[resourceId]
      return next
    })
  }, [])

  const getBuffer = useCallback((resourceId: string) => buffers[resourceId], [buffers])

  const value = useMemo<EditBufferContextValue>(
    () => ({ getBuffer, setBasicInfo, setProjectDetails, clear }),
    [getBuffer, setBasicInfo, setProjectDetails, clear],
  )

  return <EditBufferContext.Provider value={value}>{children}</EditBufferContext.Provider>
}
