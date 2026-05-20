import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { ToastContainer } from '@/components/ui/Toast';
import { TopLoadingBar } from '@/components/ui/TopLoadingBar';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <TopLoadingBar />
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
      <ToastContainer />
    </div>
  );
}
