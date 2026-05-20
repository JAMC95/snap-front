import { Link, NavLink } from 'react-router-dom';
import { useLogout } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const logout = useLogout();

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/dashboard" className="text-xl font-bold text-indigo-600">
          Snap
        </Link>

        <nav className="flex items-center gap-6">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `text-sm font-medium ${isActive ? 'text-indigo-600' : 'text-gray-600 hover:text-gray-900'}`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/urls"
            className={({ isActive }) =>
              `text-sm font-medium ${isActive ? 'text-indigo-600' : 'text-gray-600 hover:text-gray-900'}`
            }
          >
            My URLs
          </NavLink>
        </nav>

        <Button variant="ghost" size="sm" onClick={logout}>
          Log out
        </Button>
      </div>
    </header>
  );
}
