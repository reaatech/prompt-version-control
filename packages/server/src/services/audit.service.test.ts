import { beforeEach, describe, expect, it, vi } from 'vitest';
import { prisma } from '../db/client.js';
import { logger } from '../utils/logger.js';
import { AuditService } from './audit.service.js';

vi.mock('../db/client.js', () => ({
  prisma: { auditLog: { create: vi.fn() } },
}));

vi.mock('../utils/logger.js', () => ({
  logger: { error: vi.fn() },
}));

describe('AuditService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('does not expose audit snapshots or actor credentials in failure logs', async () => {
    vi.mocked(prisma.auditLog.create).mockRejectedValue(new Error('database unavailable'));
    const service = new AuditService();
    const entry = {
      actorId: 'sensitive-api-key-id',
      action: 'prompt.update',
      resourceType: 'prompt',
      resourceId: 'prompt-1',
      projectId: 'project-1',
      before: { apiKey: 'before-secret' },
      after: { apiKey: 'after-secret' },
      ipAddress: '127.0.0.1',
      requestId: 'request-1',
    } as Parameters<typeof service.log>[0];

    await service.log(entry);

    const metadata = vi.mocked(logger.error).mock.calls[0]?.[0];
    expect(metadata).toMatchObject({ action: 'prompt.update', requestId: 'request-1' });
    expect(JSON.stringify(metadata)).not.toContain('sensitive-api-key-id');
    expect(JSON.stringify(metadata)).not.toContain('before-secret');
    expect(JSON.stringify(metadata)).not.toContain('after-secret');
  });
});
