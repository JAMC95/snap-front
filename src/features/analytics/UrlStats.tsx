import { useParams, Link } from 'react-router-dom';
import { useUrlStats } from '@/hooks/useAnalytics';
import { Spinner } from '@/components/ui/Spinner';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { extractErrorMessage } from '@/api/client';

export function UrlStats() {
  const { code = '' } = useParams<{ code: string }>();
  const { data, isLoading, isError, error } = useUrlStats(code);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link to="/urls" className="text-sm text-gray-500 hover:text-gray-700">
          ← My URLs
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">/{code}</h1>
      </div>

      {isLoading && <Spinner />}
      {isError && <ErrorMessage message={extractErrorMessage(error)} />}

      {data && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-sm text-gray-500">Total Clicks</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">{data.total_clicks}</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <p className="text-sm text-gray-500">Original URL</p>
              <a
                href={data.original_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block truncate text-sm font-medium text-indigo-600 hover:underline"
              >
                {data.original_url}
              </a>
            </div>
          </div>

          <section aria-label="Recent events">
            <h2 className="mb-3 text-base font-semibold text-gray-900">Recent Clicks</h2>
            {data.events.length === 0 ? (
              <p className="text-sm text-gray-500">No clicks yet.</p>
            ) : (
              <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
                {data.events.map((event) => (
                  <li key={event.id} className="flex items-center justify-between px-4 py-3 text-sm">
                    <time className="text-gray-500" dateTime={event.visited_at}>
                      {new Date(event.visited_at).toLocaleString()}
                    </time>
                    <span className="text-gray-400 truncate max-w-xs text-xs">
                      {event.user_agent ?? 'Unknown agent'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
