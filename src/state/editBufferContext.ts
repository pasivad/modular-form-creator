import { createContext } from 'react'
import type { BasicInfo, ProjectDetails } from '../types/resource'

export interface ResourceBuffer {
  basicInfo?: BasicInfo
  projectDetails?: ProjectDetails
}

export interface EditBufferContextValue {
  getBuffer(resourceId: string): ResourceBuffer | undefined
  setBasicInfo(resourceId: string, data: BasicInfo): void
  setProjectDetails(resourceId: string, data: ProjectDetails): void
  clear(resourceId: string): void
}

export const EditBufferContext = createContext<EditBufferContextValue | undefined>(
  undefined,
)
