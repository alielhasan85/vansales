// The rules of docs/ARCHITECTURE.md#dependency-rules-enforced-in-ci-by-dependency-cruiser.
// Tested against test/deps-fixture by test/dependency-rules.test.ts.
const domainSource = { path: '^packages/domain/', pathNot: '\\.test\\.ts$' };
// A module folder is packages/domain/src/<slug>/ or apps/api/src/modules/<slug>/.
const moduleRoots = 'packages/domain/src|apps/api/src/modules';
const moduleFolder = `^(${moduleRoots})/[^/]+/`;
const moduleIndex = `^(${moduleRoots})/[^/]+/index\\.ts$`;

/** @type {import('dependency-cruiser').IConfiguration} */
export default {
  forbidden: [
    {
      name: 'domain-is-pure',
      comment: 'domain imports only domain modules and contracts types (ADR-003)',
      severity: 'error',
      from: domainSource,
      to: { pathNot: '^packages/(domain|contracts)/' },
    },
    {
      name: 'domain-contracts-types-only',
      comment: 'domain takes only types from contracts, never runtime code (ADR-003)',
      severity: 'error',
      from: domainSource,
      to: { path: '^packages/contracts/', dependencyTypesNot: ['type-only'] },
    },
    {
      name: 'clients-not-to-server',
      comment: 'web and mobile never import db, ledger or the API: they call the API over HTTP',
      severity: 'error',
      from: { path: '^apps/(web|mobile)/' },
      to: { path: ['^(packages/(db|ledger)|apps/api)/', '@prisma/'] },
    },
    {
      name: 'module-via-index',
      comment: "a module imports another module only through that module's index.ts",
      severity: 'error',
      from: { path: `^(${moduleRoots})/([^/]+)/` },
      to: { path: moduleFolder, pathNot: ['^$1/$2/', moduleIndex] },
    },
    {
      name: 'module-via-index-from-outside',
      comment: 'code outside the module folders reaches a module only through its index.ts',
      severity: 'error',
      from: { pathNot: moduleFolder },
      to: { path: moduleFolder, pathNot: moduleIndex },
    },
    {
      name: 'sql-only-in-repo',
      comment: "only a module's repo.ts touches Prisma or SQL",
      severity: 'error',
      from: { path: '^apps/api/src/modules/', pathNot: '/repo\\.ts$' },
      to: { path: ['^packages/db/', '@prisma/'] },
    },
    {
      name: 'no-circular',
      comment: 'no import cycles',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    tsPreCompilationDeps: true,
    doNotFollow: { path: 'node_modules' },
    exclude: { path: 'deps-fixture' },
    enhancedResolveOptions: { exportsFields: ['exports'] },
  },
};
