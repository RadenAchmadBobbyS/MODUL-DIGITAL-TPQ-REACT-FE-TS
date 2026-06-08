import { createBrowserRouter, Navigate } from 'react-router-dom';
import { PageWrapper } from './components/layout/PageWrapper';
import { DashboardSantri } from './pages/santri/DashboardSantri';
import { ModulHijaiyah } from './pages/santri/ModulHijaiyah';
import { ModulIqra } from './pages/santri/ModulIqra';
import { ModulTajwid } from './pages/santri/ModulTajwid';
import { ModulDoa } from './pages/santri/ModulDoa';
import { DashboardGuru } from './pages/guru/DashboardGuru';
import { LoginPage } from './pages/auth/LoginPage';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />
  },
  {
    path: '/',
    element: <ProtectedRoute allowedRole="santri" />,
    children: [
      {
        path: '/',
        element: <PageWrapper />,
        children: [
          {
            path: '/',
            element: <DashboardSantri />
          },
          {
            path: '/hijaiyah',
            element: <ModulHijaiyah />
          },
          {
            path: '/iqra',
            element: <ModulIqra />
          },
          {
            path: '/tajwid',
            element: <ModulTajwid />
          },
          {
            path: '/doa',
            element: <ModulDoa />
          }
        ]
      }
    ]
  },
  {
    path: '/guru',
    element: <ProtectedRoute allowedRole="guru" />,
    children: [
      {
        path: '',
        element: <PageWrapper />,
        children: [
          {
            path: 'dashboard',
            element: <DashboardGuru />
          }
        ]
      }
    ]
  },
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
]);
