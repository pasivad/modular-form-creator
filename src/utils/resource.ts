import type { BasicInfo, ProjectDetails, Resource } from '../types/resource'

export const emptyBasicInfo = (): BasicInfo => ({
  resourceName: '',
  owner: '',
  email: '',
  description: '',
  priority: '',
})

export const emptyProjectDetails = (): ProjectDetails => ({
  projectName: '',
  budget: '',
  category: '',
  options: [],
})

export const isBasicInfoComplete = (basicInfo: BasicInfo) =>
  Boolean(
    basicInfo.resourceName &&
    basicInfo.owner &&
    basicInfo.email &&
    basicInfo.description &&
    basicInfo.priority,
  )

export const isProjectDetailsComplete = (projectDetails: ProjectDetails) =>
  Boolean(
    projectDetails.projectName &&
    projectDetails.budget &&
    projectDetails.category &&
    projectDetails.options.length > 0,
  )

export const canProvision = (resource: Resource) =>
  resource.status === 'draft' &&
  isBasicInfoComplete(resource.basicInfo) &&
  isProjectDetailsComplete(resource.projectDetails)
