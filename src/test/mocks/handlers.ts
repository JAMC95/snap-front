import { http, HttpResponse } from 'msw';

const BASE = 'http://localhost:3000';

export const handlers = [
  http.post(`${BASE}/auth/login`, () =>
    HttpResponse.json({ token: 'fake-jwt-token' }, { status: 200 }),
  ),

  http.post(`${BASE}/auth/register`, () =>
    HttpResponse.json({ token: 'fake-jwt-token' }, { status: 201 }),
  ),

  http.get(`${BASE}/urls`, () =>
    HttpResponse.json(
      [
        {
          id: 1,
          short_code: 'abc123',
          original_url: 'https://example.com',
          user_id: 1,
          created_at: '2026-01-01T00:00:00Z',
          expires_at: null,
        },
      ],
      { status: 200 },
    ),
  ),

  http.post(`${BASE}/urls`, () =>
    HttpResponse.json(
      {
        id: 2,
        short_code: 'xyz789',
        original_url: 'https://new.example.com',
        user_id: 1,
        created_at: '2026-01-01T00:00:00Z',
        expires_at: null,
      },
      { status: 201 },
    ),
  ),

  http.delete(`${BASE}/urls/:code`, () => new HttpResponse(null, { status: 204 })),

  http.get(`${BASE}/urls/dashboard`, () =>
    HttpResponse.json(
      {
        period_days: 30,
        total_urls: 1,
        total_clicks: 42,
        urls: [
          {
            id: 1,
            short_code: 'abc123',
            original_url: 'https://example.com',
            created_at: '2026-01-01T00:00:00Z',
            clicks: 42,
          },
        ],
        daily_clicks: [{ day: '2026-05-20', clicks: 5 }],
      },
      { status: 200 },
    ),
  ),

  http.get(`${BASE}/urls/:code/stats`, ({ params }) =>
    HttpResponse.json(
      {
        id: 1,
        short_code: params.code,
        original_url: 'https://example.com',
        user_id: 1,
        created_at: '2026-01-01T00:00:00Z',
        expires_at: null,
        total_clicks: 42,
        events: [
          {
            id: 1,
            url_id: 1,
            visited_at: '2026-05-20T10:00:00Z',
            ip: '127.0.0.1',
            user_agent: 'Mozilla/5.0',
          },
        ],
      },
      { status: 200 },
    ),
  ),
];
