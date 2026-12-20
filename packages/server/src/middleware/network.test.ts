import { Hono } from 'hono';
import { describe, expect, it } from 'vitest';
import { assertSecureRuntime, networkGuard, resolveHost } from './network.js';

describe('network safeguards', () => {
  it('defaults to loopback', () => {
    expect(resolveHost({})).toBe('127.0.0.1');
    expect(resolveHost({ HOST: '0.0.0.0' })).toBe('0.0.0.0');
  });

  it('requires an API-key pepper for production and remote binds', () => {
    expect(() => assertSecureRuntime({ NODE_ENV: 'production' }, '127.0.0.1')).toThrow(
      /API_KEY_PEPPER/,
    );
    expect(() => assertSecureRuntime({}, '0.0.0.0')).toThrow(/API_KEY_PEPPER/);
    expect(() =>
      assertSecureRuntime({ NODE_ENV: 'production', API_KEY_PEPPER: 'secret' }, '0.0.0.0'),
    ).not.toThrow();
  });

  it('rejects untrusted Host and Origin headers', async () => {
    const app = new Hono();
    app.use('*', networkGuard({ host: '127.0.0.1', allowedHosts: ['prompts.example.com'] }));
    app.get('/test', (c) => c.json({ ok: true }));

    expect((await app.request('/test', { headers: { host: 'localhost' } })).status).toBe(200);
    expect((await app.request('/test', { headers: { host: 'prompts.example.com' } })).status).toBe(
      200,
    );
    expect((await app.request('/test', { headers: { host: 'attacker.example' } })).status).toBe(
      403,
    );
    expect(
      (
        await app.request('/test', {
          headers: { host: 'localhost', origin: 'https://attacker.example' },
        })
      ).status,
    ).toBe(403);
  });
});
