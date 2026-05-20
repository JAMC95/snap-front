import { useRef, useState } from 'react';
import { useCreateUrl } from '@/hooks/useUrls';
import { CreateUrlRequestSchema } from '@/types/url.types';
import { extractErrorMessage } from '@/api/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ErrorMessage } from '@/components/ui/ErrorMessage';

export function CreateUrlForm() {
  const createUrl = useCreateUrl();
  const formRef = useRef<HTMLFormElement>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const raw = {
      original_url: formData.get('original_url'),
      expires_at: formData.get('expires_at') || undefined,
    };
    const result = CreateUrlRequestSchema.safeParse(raw);

    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) errors[String(err.path[0])] = err.message;
      });
      setFieldErrors(errors);
      return;
    }

    createUrl.mutate(result.data, {
      onSuccess: () => formRef.current?.reset(),
    });
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-gray-900">Shorten a URL</h2>

      <Input
        name="original_url"
        type="url"
        label="URL"
        placeholder="https://example.com/very/long/url"
        error={fieldErrors.original_url}
      />
      <Input
        name="expires_at"
        type="datetime-local"
        label="Expires at (optional)"
        error={fieldErrors.expires_at}
      />

      {createUrl.isError && <ErrorMessage message={extractErrorMessage(createUrl.error)} />}

      <Button type="submit" isLoading={createUrl.isPending} size="sm" className="self-start">
        Shorten
      </Button>
    </form>
  );
}
