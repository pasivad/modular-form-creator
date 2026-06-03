import { request } from './client'
import type {
  BasicInfo,
  ListResourcesParams,
  ProjectDetails,
  Resource,
  ResourceListResponse,
  ResourcePayload,
} from '../types/resource'

export const resourcesApi = {
  list(params: ListResourcesParams = {}, signal?: AbortSignal) {
    return request<ResourceListResponse>('/api/resources', {
      query: { ...params },
      signal,
    })
  },

  get(id: string | number, signal?: AbortSignal) {
    return request<Resource>(`/api/resources/${id}`, { signal })
  },

  create(resourceName: string) {
    return request<Resource>('/api/resources', {
      method: 'POST',
      body: { resourceName },
    })
  },

  updateBasicInfo(id: string | number, data: BasicInfo) {
    return request<Resource>(`/api/resources/${id}/basic-info`, {
      method: 'PATCH',
      body: data,
    })
  },

  updateProjectDetails(id: string | number, data: ProjectDetails) {
    return request<Resource>(`/api/resources/${id}/project-details`, {
      method: 'PATCH',
      body: data,
    })
  },

  provision(id: string | number) {
    return request<Resource>(`/api/resources/${id}/provisioning`, {
      method: 'PATCH',
    })
  },

  replace(id: string | number, data: ResourcePayload) {
    return request<Resource>(`/api/resources/${id}`, {
      method: 'PUT',
      body: data,
    })
  },

  remove(id: string | number) {
    return request<Resource>(`/api/resources/${id}`, {
      method: 'DELETE',
    })
  },
}
