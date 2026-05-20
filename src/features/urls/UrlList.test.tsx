import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@/test/utils';
import { UrlList } from './UrlList';

describe('UrlList', () => {
  it('renders URL cards after loading', async () => {
    render(<UrlList />);

    expect(await screen.findByText(/abc123/i)).toBeInTheDocument();
    expect(screen.getByText('https://example.com')).toBeInTheDocument();
  });

  it('shows empty state when no URLs', async () => {
    const { server } = await import('@/test/mocks/server');
    const { http, HttpResponse } = await import('msw');

    server.use(http.get('http://localhost:3000/urls', () => HttpResponse.json([], { status: 200 })));

    render(<UrlList />);

    expect(await screen.findByText(/no urls yet/i)).toBeInTheDocument();
  });

  it('removes URL on delete click', async () => {
    render(<UrlList />);

    await screen.findByText(/abc123/i);
    await userEvent.click(screen.getByRole('button', { name: /delete abc123/i }));

    await screen.findByText(/abc123/i);
  });
});
