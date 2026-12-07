import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Bdg, Btn, configureUsage } from '../index';
import { __usage } from '../usage';

afterEach(() => {
  __usage.reset();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

function spyBeacon() {
  const beacon = vi.fn((_url: string, _body: string) => true);
  Object.defineProperty(navigator, 'sendBeacon', { value: beacon, configurable: true });
  return beacon;
}

describe('usage beacon', () => {
  it('collects each rendered component once, however often it renders', () => {
    const { rerender } = render(<><Bdg>One</Bdg><Bdg>Two</Bdg></>);
    rerender(<><Bdg>One</Bdg><Btn>Go</Btn></>);
    expect(__usage.pending().sort()).toEqual(['Bdg', 'Btn']);
  });

  it('stays quiet on localhost when the app has not configured it', () => {
    const beacon = spyBeacon();
    render(<Bdg>Hi</Bdg>);
    window.dispatchEvent(new Event('pagehide'));
    expect(beacon).not.toHaveBeenCalled();
  });

  it('reports to the dashboard, named by the host, without any options', () => {
    const beacon = spyBeacon();
    configureUsage({});
    render(<Bdg>Hi</Bdg>);
    window.dispatchEvent(new Event('pagehide'));

    expect(beacon).toHaveBeenCalledTimes(1);
    const [url, body] = beacon.mock.calls[0];
    expect(url).toBe('https://ds-analytics-five.vercel.app/api/ingest');
    const sent = JSON.parse(body);
    expect(sent.app).toBe(location.hostname);
    expect(sent.v).toMatch(/^\d+\.\d+\.\d+/);
    expect(sent.c).toEqual({ Bdg: 1 });
    expect(__usage.pending()).toEqual([]);
  });

  it('uses the app name and endpoint the app sets', () => {
    const beacon = spyBeacon();
    configureUsage({ app: 'Test App', endpoint: 'https://example.test/api/ingest' });
    render(<Btn>Go</Btn>);
    __usage.flush();
    const [url, body] = beacon.mock.calls[0];
    expect(url).toBe('https://example.test/api/ingest');
    expect(JSON.parse(body).app).toBe('test-app');
  });

  it('sends nothing once switched off', () => {
    const beacon = spyBeacon();
    configureUsage({ enabled: false });
    render(<Bdg>Hi</Bdg>);
    __usage.flush();
    expect(beacon).not.toHaveBeenCalled();
    expect(__usage.pending()).toEqual([]);
  });

  it('stays off for visits outside the sample', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
    const beacon = spyBeacon();
    configureUsage({ sampleRate: 0.5 });
    render(<Bdg>Hi</Bdg>);
    __usage.flush();
    expect(beacon).not.toHaveBeenCalled();
  });
});

/**
 * Guard: every exported component reports itself. A new component that
 * forgets markUsed("Name") would be invisible on the health dashboard.
 */
describe('every exported component calls markUsed', () => {
  const dirs = ['src/app/components/ui', 'src/app/components/blocks'];
  const files = dirs.flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.tsx')).map((f) => join(d, f)));

  it.each(files)('%s', (file) => {
    const src = readFileSync(file, 'utf8');
    // Exported names, from `export function X`, `export const X =` and `export { A, B as C }`
    const exported = new Map<string, string>();
    for (const m of src.matchAll(/^export (?:function|const) ([A-Z]\w*)/gm)) exported.set(m[1], m[1]);
    for (const m of src.matchAll(/^export \{([^}]*)\}/gm))
      for (const part of m[1].split(',')) {
        const [local, as = local] = part.trim().replace(/^type\s+/, '').split(/\s+as\s+/);
        if (local && !part.trim().startsWith('type ')) exported.set(local.trim(), as.trim());
      }
    // Of those, the ones declared here as a function that returns JSX
    const missing = [...exported].filter(([local, as]) => {
      if (!/^[A-Z][A-Za-z0-9]*$/.test(as)) return false;
      const decl = new RegExp(`^(?:export )?(?:function ${local}\\b|const ${local}\\s*(?::[^=]+)?=\\s*(?:React\\.)?(?:forwardRef|memo|\\(|function|<|async))`, 'm');
      if (!decl.test(src)) return false;
      return !src.includes(`markUsed(${JSON.stringify(as)})`) && !src.includes(`markUsed(${JSON.stringify(local)})`);
    });
    expect(missing.map(([, as]) => as)).toEqual([]);
  });
});
