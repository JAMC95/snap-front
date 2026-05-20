import { z } from 'zod';

export const UrlSchema = z.object({
  id: z.number(),
  short_code: z.string(),
  original_url: z.string().url(),
  user_id: z.number(),
  created_at: z.string().datetime(),
  expires_at: z.string().datetime().nullable().optional(),
});

export const CreateUrlRequestSchema = z.object({
  original_url: z.string().url('Must be a valid URL'),
  expires_at: z.string().datetime().optional(),
});

export type Url = z.infer<typeof UrlSchema>;
export type CreateUrlRequest = z.infer<typeof CreateUrlRequestSchema>;
