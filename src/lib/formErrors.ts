import type { ZodError } from 'zod';

export function toFieldErrors(error: ZodError): Record<string, string> {
  return Object.fromEntries(
    error.errors
      .filter((e) => e.path.length > 0)
      .map((e) => [String(e.path[0]), e.message]),
  );
}
