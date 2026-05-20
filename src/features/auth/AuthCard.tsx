import type { ReactNode } from 'react';

interface AuthCardProps {
  title: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthCard({ title, children, footer }: AuthCardProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">

        <div className="mb-8 text-center">
          <span className="text-3xl font-black tracking-tight text-indigo-600">snap</span>
          <p className="mt-1 text-sm text-gray-500">URL shortener</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="mb-6 text-xl font-semibold text-gray-900">{title}</h1>
          {children}
        </div>

        <div className="mt-4 text-center text-sm text-gray-500">{footer}</div>
      </div>
    </div>
  );
}
