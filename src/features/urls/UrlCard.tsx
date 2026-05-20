import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDeleteUrl } from '@/hooks/useUrls';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import type { Url } from '@/types/url.types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace('/api', '') ?? 'http://localhost:3000';

interface UrlCardProps {
  url: Url;
}

export function UrlCard({ url }: UrlCardProps) {
  const deleteUrl = useDeleteUrl();
  const shortLink = `${BASE_URL}/${url.short_code}`;
  const [copied, setCopied] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(shortLink).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const handleDeleteConfirm = () => {
    deleteUrl.mutate(url.short_code, {
      onSettled: () => setConfirmOpen(false),
    });
  };

  return (
    <>
      <article className="flex items-start justify-between gap-4 rounded-lg border border-gray-200 bg-white p-4">
        <div className="min-w-0 flex-1">
          <a
            href={shortLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-indigo-600 hover:underline"
          >
            {shortLink}
          </a>
          <p className="mt-1 truncate text-sm text-gray-500">{url.original_url}</p>
          <p className="mt-1 text-xs text-gray-400">
            Created {new Date(url.created_at).toLocaleDateString()}
            {url.expires_at && ` · Expires ${new Date(url.expires_at).toLocaleDateString()}`}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleCopy} aria-label={`Copy ${url.short_code}`}>
            {copied ? 'Copied!' : 'Copy'}
          </Button>
          <Link
            to={`/urls/${url.short_code}/stats`}
            className="text-sm font-medium text-gray-600 hover:text-indigo-600"
          >
            Stats
          </Link>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setConfirmOpen(true)}
            aria-label={`Delete ${url.short_code}`}
          >
            Delete
          </Button>
        </div>
      </article>

      {confirmOpen && (
        <Dialog
          title={`Delete /${url.short_code}?`}
          description="This cannot be undone."
          confirmLabel="Delete"
          isLoading={deleteUrl.isPending}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setConfirmOpen(false)}
        />
      )}
    </>
  );
}
