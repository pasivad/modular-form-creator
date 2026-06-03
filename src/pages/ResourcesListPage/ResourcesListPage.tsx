import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input, Select } from '../../design-system'
import { resourcesApi } from '../../api/resources'
import type { Pagination, Resource, ResourceStatus } from '../../types/resource'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'
import { PageHeader } from '../../components/PageHeader'
import { LoadingState } from '../../components/LoadingState'
import { ErrorState } from '../../components/ErrorState'
import { EmptyState } from '../../components/EmptyState'
import { ResourceListRow } from './components/ResourceListRow'
import { CreateResourceDrawer } from './components/CreateResourceDrawer'
import { Filters, List, Pager, PagerStatus } from './ResourcesListPage.styles'

type StatusFilter = ResourceStatus | ''

function ResourcesListPage() {
  const navigate = useNavigate()
  const [items, setItems] = useState<Resource[]>([])
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('')
  const [nameSearch, setNameSearch] = useState('')
  const debouncedNameSearch = useDebouncedValue(nameSearch)
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [drawerKey, setDrawerKey] = useState(0)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [refreshCount, setRefreshCount] = useState(0)

  const reload = useCallback(() => setRefreshCount((n) => n + 1), [])

  useEffect(() => {
    const controller = new AbortController()
    let cancelled = false

    resourcesApi
      .list(
        {
          page,
          pageSize: 10,
          sortOrder,
          status: statusFilter || undefined,
          name: debouncedNameSearch.trim() || undefined,
        },
        controller.signal,
      )
      .then((data) => {
        if (cancelled || controller.signal.aborted) return
        setItems(data.items)
        setPagination(data.pagination)
        setError(null)
        setLoading(false)
      })
      .catch((err: Error) => {
        if (cancelled || controller.signal.aborted) return
        setError(err.message || 'Failed to load resources')
        setLoading(false)
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [page, sortOrder, statusFilter, debouncedNameSearch, refreshCount])

  const handleDelete = async (resource: Resource) => {
    if (!window.confirm(`Delete "${resource.name}"?`)) return

    setDeletingId(resource._id)
    try {
      await resourcesApi.remove(resource.resourceId)
      reload()
    } catch (err) {
      window.alert(err instanceof Error ? err.message : 'Delete failed')
    } finally {
      setDeletingId(null)
    }
  }

  const totalPages = pagination?.totalPages ?? 1
  const currentPage = pagination?.page ?? page

  return (
    <>
      <PageHeader
        title="Resources"
        actions={
          <Button
            type="button"
            onClick={() => {
              setDrawerKey((k) => k + 1)
              setIsDrawerOpen(true)
            }}
          >
            New resource
          </Button>
        }
      />

      <Filters>
        <Input
          label="Search by name"
          placeholder="Name..."
          value={nameSearch}
          onChange={(event) => {
            setPage(1)
            setNameSearch(event.target.value)
          }}
        />
        <Select
          label="Status"
          value={statusFilter}
          onChange={(event) => {
            setPage(1)
            setStatusFilter(event.target.value as StatusFilter)
          }}
          options={[
            { value: '', label: 'All' },
            { value: 'draft', label: 'Draft' },
            { value: 'completed', label: 'Completed' },
          ]}
        />
        <Select
          label="Sort"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value as 'asc' | 'desc')}
          options={[
            { value: 'desc', label: 'Newest first' },
            { value: 'asc', label: 'Oldest first' },
          ]}
        />
      </Filters>

      {loading && <LoadingState />}
      {error && <ErrorState message={error} />}
      {!loading && !error && items.length === 0 && (
        <EmptyState message="No resources found." />
      )}

      {!loading && !error && items.length > 0 && (
        <List>
          {items.map((resource) => (
            <ResourceListRow
              key={resource._id}
              resource={resource}
              deleting={deletingId === resource._id}
              onOpen={() => navigate(`/resources/${resource.resourceId}`)}
              onDelete={() => handleDelete(resource)}
            />
          ))}
        </List>
      )}

      {pagination && pagination.totalPages > 1 && (
        <Pager>
          <Button
            type="button"
            variant="secondary"
            disabled={currentPage <= 1}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          >
            Previous
          </Button>
          <PagerStatus>
            Page {currentPage} of {totalPages}
          </PagerStatus>
          <Button
            type="button"
            variant="secondary"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          >
            Next
          </Button>
        </Pager>
      )}

      <CreateResourceDrawer
        key={drawerKey}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onCreated={(resource) => {
          setIsDrawerOpen(false)
          navigate(`/resources/${resource.resourceId}`)
        }}
      />
    </>
  )
}

export default ResourcesListPage
