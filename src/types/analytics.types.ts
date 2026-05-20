import { z } from 'zod';
import { UrlSchema } from './url.types';

export const AnalyticsEventSchema = z.object({
  id: z.number(),
  url_id: z.number(),
  visited_at: z.string().datetime(),
  ip: z.string().nullable().optional(),
  user_agent: z.string().nullable().optional(),
});

export const UrlStatsSchema = UrlSchema.extend({
  total_clicks: z.number(),
  events: z.array(AnalyticsEventSchema),
});

export const DashboardUrlSchema = z.object({
  id: z.number(),
  short_code: z.string(),
  original_url: z.string().url(),
  created_at: z.string().datetime(),
  expires_at: z.string().datetime().nullable().optional(),
  clicks: z.number(),
});

export const DailyClicksSchema = z.object({
  day: z.string(),
  clicks: z.number(),
});

export const DashboardDataSchema = z.object({
  period_days: z.number(),
  total_urls: z.number(),
  total_clicks: z.number(),
  urls: z.array(DashboardUrlSchema),
  daily_clicks: z.array(DailyClicksSchema),
});

export type AnalyticsEvent = z.infer<typeof AnalyticsEventSchema>;
export type UrlStats = z.infer<typeof UrlStatsSchema>;
export type DashboardUrl = z.infer<typeof DashboardUrlSchema>;
export type DailyClicks = z.infer<typeof DailyClicksSchema>;
export type DashboardData = z.infer<typeof DashboardDataSchema>;
