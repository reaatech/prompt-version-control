import type { MiddlewareHandler } from 'hono';

const loopbackHosts = new Set(['localhost', '127.0.0.1', '::1']);

export function resolveHost(env: { HOST?: string }): string {
  return env.HOST?.trim() || '127.0.0.1';
}

export function assertSecureRuntime(
  env: { NODE_ENV?: string; API_KEY_PEPPER?: string },
  host: string,
): void {
  const remoteBind = !loopbackHosts.has(host.toLowerCase());
  if ((env.NODE_ENV === 'production' || remoteBind) && !env.API_KEY_PEPPER?.trim()) {
    throw new Error('API_KEY_PEPPER is required for production and non-loopback bindings');
  }
}

function hostname(value: string): string | null {
  if (value.length === 0 || value.length > 255) return null;
  try {
    const url = new URL(value.includes('://') ? value : `http://${value}`);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    const name = url.hostname.toLowerCase();
    return name.startsWith('[') && name.endsWith(']') ? name.slice(1, -1) : name;
  } catch {
    return null;
  }
}

export function networkGuard(options: {
  host: string;
  allowedHosts?: Iterable<string>;
}): MiddlewareHandler {
  const allowed = new Set(loopbackHosts);
  allowed.add(options.host.toLowerCase());
  for (const value of options.allowedHosts ?? []) {
    const parsed = hostname(value);
    if (parsed) allowed.add(parsed);
  }

  return async (c, next) => {
    const requestHost = hostname(c.req.header('host') ?? '');
    const origin = c.req.header('origin');
    const originHost = origin === undefined ? null : hostname(origin);
    if (
      !requestHost ||
      !allowed.has(requestHost) ||
      (origin !== undefined && (!originHost || !allowed.has(originHost)))
    ) {
      return c.json({ error: { code: 'FORBIDDEN_HOST', message: 'Forbidden' } }, 403);
    }
    return next();
  };
}
