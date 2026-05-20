import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { PublicRoute } from '@/components/PublicRoute';
import { AppLayout } from '@/components/layout/AppLayout';
import { LoginForm } from '@/features/auth/LoginForm';
import { RegisterForm } from '@/features/auth/RegisterForm';
import { Dashboard } from '@/features/analytics/Dashboard';
import { UrlList } from '@/features/urls/UrlList';
import { UrlStats } from '@/features/analytics/UrlStats';
import { NotFound } from '@/features/NotFound';

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      { path: '/login', element: <LoginForm /> },
      { path: '/register', element: <RegisterForm /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/', element: <Dashboard /> },
          { path: '/dashboard', element: <Dashboard /> },
          { path: '/urls', element: <UrlList /> },
          { path: '/urls/:code/stats', element: <UrlStats /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFound /> },
]);
