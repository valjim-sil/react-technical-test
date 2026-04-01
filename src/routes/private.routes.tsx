import type { RouteObject } from 'react-router-dom'

import PrivateLayout from '@/components/layouts/private-layout'
import DashboardPage from '@/pages/dashboard/dashboard-page'
import PrivateGuard from '@/routes/private-guard'

const privateRoutes: RouteObject[] = [
  {
    path: '/dashboard',
    element: <PrivateGuard />,
    children: [
      {
        element: <PrivateLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
        ],
      },
    ],
  },
]

export default privateRoutes
