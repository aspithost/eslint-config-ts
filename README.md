# @abelspithost/eslint-config-ts

![NPM Version](https://img.shields.io/npm/v/@abelspithost/eslint-config-ts)
![Build](https://img.shields.io/github/actions/workflow/status/aspithost/eslint-config-ts/cicd.yml)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=aspithost_eslint-config-ts&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=aspithost_eslint-config-ts)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=aspithost_eslint-config-ts&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=aspithost_eslint-config-ts)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=aspithost_eslint-config-ts&metric=coverage)](https://sonarcloud.io/summary/new_code?id=aspithost_eslint-config-ts)

Author's note: This library exposes an ESLint flat config for TypeScript projects, with JavaScript support. It adds (very) opinionated (stylistic) configuration that I like to use across my own projects, but it may not suit everyone. I maintain this library according to the [semantic versioning convention](https://semver.org/).
 
Includes:

- ESLint recommended rules (TS and JS)
- [eslint-plugin-jsdoc](https://github.com/gajus/eslint-plugin-jsdoc) recommended rules for JS files
- [typescript-eslint](https://typescript-eslint.io/) strict and stylistic rules that use TypeScript type information, via `projectService`
- Stylistic rules for TS and JS files (quotes, trailing commas, semicolons, 2-space indent, etc.)
- Consistent type imports (`import type`) in TS files
- Unused variables and arguments whose names start with `_` pass the unused-name checks

This ESLint preset checks JS files without type information.

## Installation

```bash
npm install -D @abelspithost/eslint-config-ts eslint typescript jiti
```

## Usage

Create an `eslint.config.ts` in your project root:

```ts
import type { Config } from 'eslint/config';
import { createConfig } from '@abelspithost/eslint-config-ts';

const eslintConfig: Config[] = createConfig();
export default eslintConfig;
```

This repo also exports `createConfigJs` and `createConfigTs` directly, so you can use either of them if you want only a JS or TS config.

### Custom options

You can specify optional options:

```ts
import globals from 'globals';
import { createConfig } from '@abelspithost/eslint-config-ts';

export default createConfig({
  globalIgnores: ['dist/**', 'node_modules/**'],
  js: {
    files: ['scripts/**/*.js'],
    globals: globals.browser,
    ignores: ['**/*.generated.js'],
    plugins: { /* additional JS plugins */ },
    rules: { /* additional JS rules */ },
  },
  ts: {
    allowDefaultProject: ['*.config.ts'],
    files: ['src/**/*.ts', 'lib/**/*.ts'],
    globals: globals.browser,
    ignores: ['**/*.generated.ts'],
    plugins: { /* additional TS plugins */ },
    rules: { /* additional TS rules */ },
    tsconfigRootDir: import.meta.dirname,
  },
});
```

| Option                | Description                                                          |
| --------------------- | -------------------------------------------------------------------- |
| `globalIgnores`       | Globs that make ESLint and later configs ignore matching 0files.     |
| `js.files`            | Globs for JS files; ESLint applies no type-aware rules to them.      |
| `js.globals`          | JS globals.                                                          |
| `js.ignores`          | Globs skipped by the JS preset while other configs can still lint them. |
| `js.plugins`          | Additional JS plugins; same-named plugins override preset plugins.   |
| `js.rules`            | Rules for JS files; same-named rules override defaults.              |
| `ts.allowDefaultProject` | Extra TS file globs outside `tsconfig.json` to include in project service. |
| `ts.files`            | Globs for TS files; strict rules use TypeScript type information.    |
| `ts.globals`          | TS globals.                                                          |
| `ts.ignores`          | Globs skipped by the TS preset while other configs can still lint them. |
| `ts.plugins`          | Additional TS plugins; same-named plugins override preset plugins.   |
| `ts.rules`            | Rules for TS files; same-named rules override defaults.              |
| `ts.tsconfigRootDir`  | Root for resolving `tsconfig.json`; usually `import.meta.dirname`.   |

Keep `ts.files` and `js.files` separate; type-aware rules fail on JS files.

Each preset hardcodes its own default globals, plugins, and rules. `createConfigJs` and
`createConfigTs` merge user-provided entries into those defaults, so users only need to add
their own entries. A user-provided entry overrides a same-named default.

### Defaults

| Option                   | Default                                           |
| ------------------------ | ------------------------------------------------- |
| `globalIgnores`          | `['**/build/**', '**/coverage/**', '**/dist/**']` |
| `js.files`               | `['**/*.{js,mjs,cjs,jsx}']`                       |
| `js.globals`             | `globals.node`                                    |
| `js.ignores`             | `[]`                                              |
| `js.plugins`             | `import-x` and `@stylistic`                       |
| `js.rules`               | `no-unused-vars` ignores names that start with `_` |
| `ts.allowDefaultProject` | `[]`                                              |
| `ts.files`               | `['**/*.{ts,mts,cts,tsx}']`                       |
| `ts.globals`             | `globals.node`                                    |
| `ts.ignores`             | `[]`                                              |
| `ts.plugins`             | `import-x`, `@stylistic`, and `tsdoc`             |
| `ts.rules`               | TSDoc syntax, type-only imports, and unused-name checks |
| `ts.tsconfigRootDir`     | None                                              |
