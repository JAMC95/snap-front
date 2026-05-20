import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { useDashboard } from '@/hooks/useAnalytics';
import { Spinner } from '@/components/ui/Spinner';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { extractErrorMessage } from '@/api/client';

const PERIOD_OPTIONS = [7, 30, 90] as const;

export function Dashboard() {
  const [days, setDays] = useState<number>(30);
  const { data, isLoading, isError, error } = useDashboard(days);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

        <div className="flex gap-1 rounded-lg border border-gray-200 bg-white p-1">
          {PERIOD_OPTIONS.map((d) => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={`rounded px-3 py-1 text-sm font-medium transition-colors ${
                days === d ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {d}d
            </button>
          ))}
        </div>
      </div>

      {isLoading && <Spinner />}
      {isError && <ErrorMessage message={extractErrorMessage(error)} />}

      {data && (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <StatCard label="Total URLs" value={data.total_urls} />
            <StatCard label="Total Clicks" value={data.total_clicks} />
            <StatCard label="Period" value={`${data.period_days} days`} />
          </div>

          <section aria-label="URLs by clicks">
            <h2 className="mb-3 text-base font-semibold text-gray-900">Top URLs</h2>
            {data.urls.length === 0 ? (
              <p className="text-sm text-gray-500">No URLs yet.</p>
            ) : (
              <ul className="flex flex-col gap-2">
                {data.urls.map((url) => (
                  <li
                    key={url.id}
                    className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3"
                  >
                    <div className="min-w-0">
                      <Link
                        to={`/urls/${url.short_code}/stats`}
                        className="font-medium text-indigo-600 hover:underline"
                      >
                        /{url.short_code}
                      </Link>
                      <p className="truncate text-sm text-gray-500">{url.original_url}</p>
                    </div>
                    <span className="ml-4 shrink-0 text-sm font-semibold text-gray-700">
                      {url.clicks} clicks
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-label="Daily clicks chart">
            <h2 className="mb-3 text-base font-semibold text-gray-900">Daily Clicks</h2>
            {data.daily_clicks.length === 0 ? (
              <p className="text-sm text-gray-500">No clicks in this period.</p>
            ) : (
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={data.daily_clicks} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis
                      dataKey="day"
                      tick={{ fontSize: 11, fill: '#9ca3af' }}
                      tickFormatter={(v: string) => v.slice(5)}
                    />
                    <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ fontSize: 12, borderRadius: 8, borderColor: '#e5e7eb' }}
                    />
                    <Bar dataKey="clicks" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
