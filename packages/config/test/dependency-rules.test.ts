import { fileURLToPath } from 'node:url';
import { cruise } from 'dependency-cruiser';
import extractDepcruiseOptions from 'dependency-cruiser/config-utl/extract-depcruise-options';
import { describe, expect, it } from 'vitest';

const configFile = fileURLToPath(new URL('../dependency-cruiser.js', import.meta.url));
const repoRoot = fileURLToPath(new URL('../../..', import.meta.url));
const fixtureRoot = fileURLToPath(new URL('./deps-fixture', import.meta.url));

/** Cruises `apps` and `packages` under `baseDir` with the repo config; returns "rule: from -> to". */
async function violations(baseDir: string): Promise<string[]> {
  const options = await extractDepcruiseOptions(configFile);
  const { output } = await cruise(['apps', 'packages'], { ...options, baseDir });
  if (typeof output === 'string') throw new Error('expected a cruise result, got a report');
  return output.summary.violations.map((v) => `${v.rule.name}: ${v.from} -> ${v.to}`).sort();
}

describe('dependency rules (ARCHITECTURE.md#dependency-rules-enforced-in-ci-by-dependency-cruiser)', () => {
  it('flags each breaking fixture file and none of the allowed counterparts', async () => {
    expect(await violations(fixtureRoot)).toEqual([
      'clients-not-to-server: apps/mobile/src/imports-prisma.ts -> @prisma/client',
      'clients-not-to-server: apps/web/src/imports-db.ts -> packages/db/src/index.ts',
      'domain-contracts-types-only: packages/domain/src/m01-a/contracts-value.ts -> packages/contracts/src/index.ts',
      'domain-is-pure: packages/domain/src/m01-a/impure.ts -> packages/db/src/index.ts',
      'module-via-index-from-outside: packages/ledger/src/deep-domain.ts -> packages/domain/src/m02-b/internal.ts',
      'module-via-index: apps/api/src/modules/m01-a/deep-domain.ts -> packages/domain/src/m02-b/internal.ts',
      'module-via-index: packages/domain/src/m01-a/deep-import.ts -> packages/domain/src/m02-b/internal.ts',
      'no-circular: packages/sync/src/cycle-a.ts -> packages/sync/src/cycle-b.ts',
      'sql-only-in-repo: apps/api/src/modules/m01-a/service.ts -> packages/db/src/index.ts',
    ]);
  });

  it('finds no violation in the real tree', async () => {
    expect(await violations(repoRoot)).toEqual([]);
  });
});
