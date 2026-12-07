import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

/** jsdom runs on localhost, where tracking stays off; pretend to be the live docs on #button */
async function startOnLiveSite() {
  const beacon = vi.fn((_url: string, _body: string) => true);
  Object.defineProperty(navigator, 'sendBeacon', { value: beacon, configurable: true });
  const written: string[] = [];
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: (t: string) => { written.push(t); return Promise.resolve(); } },
    configurable: true,
  });
  vi.stubGlobal('location', { hostname: 'ds-web.heartstamp.com', hash: '#button' });
  const { startDocsTracking } = await import('../app/docs-tracking');
  startDocsTracking();
  const sent = () => beacon.mock.calls.map(([, body]) => JSON.parse(body));
  return { sent, written };
}

describe('docs tracking', () => {
  it('counts the first page view', async () => {
    const { sent } = await startOnLiveSite();
    expect(sent()).toEqual([{ e: 'view', p: 'button' }]);
  });

  it('counts copies from copy buttons and says what was copied', async () => {
    const { sent, written } = await startOnLiveSite();
    await navigator.clipboard.writeText('npm install @heartstampxo/design-system');
    await navigator.clipboard.writeText('<Button variant="outline">Go</Button>');
    await navigator.clipboard.writeText('#be1d2c');
    expect(written).toHaveLength(3);
    expect(sent().slice(1)).toEqual([
      { e: 'copy', p: 'button', k: 'install' },
      { e: 'copy', p: 'button', k: 'code' },
      { e: 'copy', p: 'button', k: 'text' },
    ]);
  });
});
