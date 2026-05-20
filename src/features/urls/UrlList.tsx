import { useUrls } from '@/hooks/useUrls';
import { Spinner } from '@/components/ui/Spinner';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { extractErrorMessage } from '@/api/client';
import { CreateUrlForm } from './CreateUrlForm';
import { UrlCard } from './UrlCard';

export function UrlList() {
  const { data: urls, isLoading, isError, error } = useUrls();

  return (
    <div className="flex flex-col gap-6">
      <CreateUrlForm />

      <section aria-label="Your URLs">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Your URLs</h2>

        {isLoading && <Spinner />}
        {isError && <ErrorMessage message={extractErrorMessage(error)} />}

        {urls && urls.length === 0 && (
          <p className="text-sm text-gray-500">No URLs yet. Create one above.</p>
        )}

        {urls && urls.length > 0 && (
          <ul className="flex flex-col gap-3">
            {urls.map((url) => (
              <li key={url.id}>
                <UrlCard url={url} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
