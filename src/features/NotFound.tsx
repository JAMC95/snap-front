import { Link } from 'react-router-dom';
import { useAuthStore } from '@/store/auth.store';

export function NotFound() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="text-6xl font-black text-gray-200">404</p>
      <h1 className="text-2xl font-bold text-gray-900">Page not found</h1>
      <p className="text-sm text-gray-500">The page you're looking for doesn't exist.</p>
      <Link
        to={isAuthenticated ? '/dashboard' : '/login'}
        className="mt-2 text-sm font-medium text-indigo-600 hover:underline"
      >
        {isAuthenticated ? 'Go to dashboard' : 'Go to login'}
      </Link>
    </div>
  );
}
