import { Navigate, createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { ResourcesListPage } from './pages/ResourcesListPage'
import { ResourceOverviewPage } from './pages/ResourceOverviewPage'
import { ResourceBasicInfoPage } from './pages/ResourceBasicInfoPage'
import { ResourceProjectDetailsPage } from './pages/ResourceProjectDetailsPage'
import { ResourceDetailsPage } from './pages/ResourceDetailsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/resources" replace /> },
      { path: 'resources', element: <ResourcesListPage /> },
      { path: 'resources/:resourceId', element: <ResourceOverviewPage /> },
      {
        path: 'resources/:resourceId/basic-info',
        element: <ResourceBasicInfoPage />,
      },
      {
        path: 'resources/:resourceId/project-details',
        element: <ResourceProjectDetailsPage />,
      },
      {
        path: 'resources/:resourceId/details',
        element: <ResourceDetailsPage />,
      },
      { path: '*', element: <Navigate to="/resources" replace /> },
    ],
  },
])
