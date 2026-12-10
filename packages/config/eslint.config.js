import js from '@eslint/js';
import prettier from 'eslint-config-prettier/flat';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

// Globals that reach the clock, randomness, the host or I/O. globalThis is banned so they can't be
// reached through it.
const impureGlobals = [
  'process',
  'console',
  'fetch',
  'setTimeout',
  'setInterval',
  'setImmediate',
  'queueMicrotask',
  'Buffer',
  'crypto',
  'performance',
  'globalThis',
];

export default defineConfig(
  globalIgnores(['**/coverage/', '**/deps-fixture/']),
  // CLAUDE.md rule 13: no rule can be disabled from inside a file.
  { linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: 'error' } },
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  { languageOptions: { parserOptions: { projectService: true } } },
  { files: ['**/*.{js,cjs,mjs}'], extends: [tseslint.configs.disableTypeChecked] },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      // @ts-expect-error with a description stays allowed for type tests (ADR-026).
      '@typescript-eslint/ban-ts-comment': [
        'error',
        { 'ts-expect-error': 'allow-with-description', 'ts-ignore': true, 'ts-nocheck': true },
      ],
    },
  },
  // CLAUDE.md rule 13: no skipped tests, in any form (it.skip, test.concurrent.only, ctx.skip()…).
  {
    files: ['**/*.test.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'MemberExpression[property.name=/^(skip|skipIf|runIf|only|todo)$/]',
          message: 'No skipped, focused or todo tests (CLAUDE.md rule 13).',
        },
      ],
    },
  },
  // CLAUDE.md rule 5 (ADR-003): the domain is pure, so it reads no clock, randomness, env or I/O.
  {
    files: ['packages/domain/src/**/*.ts'],
    ignores: ['**/*.test.ts'],
    rules: {
      'no-restricted-globals': [
        'error',
        ...impureGlobals.map((name) => ({
          name,
          message: 'The domain is pure: pass it in as an argument (ADR-003).',
        })),
      ],
      'no-restricted-properties': [
        'error',
        { object: 'Date', property: 'now', message: 'Pass the time in (ADR-003).' },
        { object: 'Math', property: 'random', message: 'Pass randomness in (ADR-003).' },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: "NewExpression[callee.name='Date'][arguments.length=0]",
          message: 'Pass the time in (ADR-003).',
        },
        { selector: "CallExpression[callee.name='Date']", message: 'Pass the time in (ADR-003).' },
      ],
    },
  },
  prettier,
);
