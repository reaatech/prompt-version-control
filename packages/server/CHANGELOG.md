# @reaatech/prompt-version-control-server

## 0.2.0

### Minor Changes

- [#59](https://github.com/reaatech/prompt-version-control/pull/59) [`911c5f0`](https://github.com/reaatech/prompt-version-control/commit/911c5f01cd9e049799287ca4619573edf6d55e54) Thanks [@reaatech](https://github.com/reaatech)! - Modernize the prompt versioning toolchain and migrate to patched Zod 4 and Hono dependencies. Produce dual ESM/CJS/type artifacts, generate Prisma types automatically, and add secure CI, OIDC provenance publishing, GitHub Packages mirroring, strict audits, and packed-package verification.

### Patch Changes

- [`b7c718c`](https://github.com/reaatech/prompt-version-control/commit/b7c718ca7af94ba76f80b9e3b1b3a58051e1fed8) Thanks [@reaatech](https://github.com/reaatech)! - - **@reaatech/prompt-version-control-cli** (patch): Resolves CI failure (issue [#37](https://github.com/reaatech/prompt-version-control/issues/37)) by bumping the transitive `hono` dependency override from 4.12.19 to 4.12.21, addressing a security audit finding. Includes a changeset marking this as a patch release.
  - **@reaatech/prompt-version-control-mcp** (patch): Resolves CI failure (issue [#37](https://github.com/reaatech/prompt-version-control/issues/37)) by bumping the transitive `hono` dependency override from 4.12.19 to 4.12.21, addressing a security audit finding. Includes a changeset marking this as a patch release.
  - **@reaatech/prompt-version-control** (patch): Resolves CI failure (issue [#37](https://github.com/reaatech/prompt-version-control/issues/37)) by bumping the transitive `hono` dependency override from 4.12.19 to 4.12.21, addressing a security audit finding. Includes a changeset marking this as a patch release.
  - **@reaatech/prompt-version-control-server** (patch): Resolves CI failure (issue [#37](https://github.com/reaatech/prompt-version-control/issues/37)) by bumping the transitive `hono` dependency override from 4.12.19 to 4.12.21, addressing a security audit finding. Includes a changeset marking this as a patch release.
  - **@reaatech/prompt-version-control-shared** (patch): Resolves CI failure (issue [#37](https://github.com/reaatech/prompt-version-control/issues/37)) by bumping the transitive `hono` dependency override from 4.12.19 to 4.12.21, addressing a security audit finding. Includes a changeset marking this as a patch release.

- [`55aa75d`](https://github.com/reaatech/prompt-version-control/commit/55aa75d0d955cc7d626c5ee1f853f3c26e30c9f8) Thanks [@reaatech](https://github.com/reaatech)! - - **@reaatech/prompt-version-control-cli** (patch): Updates hono override to 4.12.21 to resolve a security audit finding flagged by CI, along with devDependency maintenance bumps. Ship the patch so downstream consumers pick up the audited dependency.
  - **@reaatech/prompt-version-control-mcp** (patch): Updates hono override to 4.12.21 to resolve a security audit finding flagged by CI, along with devDependency maintenance bumps. Ship the patch so downstream consumers pick up the audited dependency.
  - **@reaatech/prompt-version-control** (patch): Updates hono override to 4.12.21 to resolve a security audit finding flagged by CI, along with devDependency maintenance bumps. Ship the patch so downstream consumers pick up the audited dependency.
  - **@reaatech/prompt-version-control-server** (patch): Updates hono override to 4.12.21 to resolve a security audit finding flagged by CI, along with devDependency maintenance bumps. Ship the patch so downstream consumers pick up the audited dependency.
  - **@reaatech/prompt-version-control-shared** (patch): Updates hono override to 4.12.21 to resolve a security audit finding flagged by CI, along with devDependency maintenance bumps. Ship the patch so downstream consumers pick up the audited dependency.

- [#38](https://github.com/reaatech/prompt-version-control/pull/38) [`5ddd666`](https://github.com/reaatech/prompt-version-control/commit/5ddd666793600b7154164babfb65f3eef953719b) Thanks [@reaatech](https://github.com/reaatech)! - Fix: CI failing on main: Dependabot, All Checks Passed, Security Audit

  Closes [#37](https://github.com/reaatech/prompt-version-control/issues/37)

- [#59](https://github.com/reaatech/prompt-version-control/pull/59) [`911c5f0`](https://github.com/reaatech/prompt-version-control/commit/911c5f01cd9e049799287ca4619573edf6d55e54) Thanks [@reaatech](https://github.com/reaatech)! - Fix: Tighten type usage: replace lazy any/unknown with true types

  Closes [#34](https://github.com/reaatech/prompt-version-control/issues/34)
- Updated dependencies [[`911c5f0`](https://github.com/reaatech/prompt-version-control/commit/911c5f01cd9e049799287ca4619573edf6d55e54), [`b7c718c`](https://github.com/reaatech/prompt-version-control/commit/b7c718ca7af94ba76f80b9e3b1b3a58051e1fed8), [`55aa75d`](https://github.com/reaatech/prompt-version-control/commit/55aa75d0d955cc7d626c5ee1f853f3c26e30c9f8), [`5ddd666`](https://github.com/reaatech/prompt-version-control/commit/5ddd666793600b7154164babfb65f3eef953719b)]:
  - @reaatech/prompt-version-control-shared@0.2.0

## 0.1.0

### Initial release

- Hono-based API server with Prisma + PostgreSQL persistence and Redis caching
- Prompt and version CRUD with SHA-256 checksums and automatic version numbering
- Tag-based lifecycle (`draft`, `staging`, `production`) with eval-gated promotion
- A/B deployments with weighted traffic splitting and sticky sessions
- Semantic diffing with line-level diffs and impact scoring
- Per-version metrics ingestion (cost, latency, quality)
- Structured Pino logging and a Prometheus `/metrics` endpoint
- OpenAPI 3.0 spec served at `/api/v1/docs`
