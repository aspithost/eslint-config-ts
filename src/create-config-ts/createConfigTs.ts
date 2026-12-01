import type { Plugin } from '@eslint/core';
import eslint from '@eslint/js';
import type { Linter } from 'eslint';
import {
  type Config,
  defineConfig,
} from 'eslint/config';
import tseslint from 'typescript-eslint';

import {
  DEFAULT_FILES_TS,
  DEFAULT_GLOBALS,
  DEFAULT_PLUGINS_TS,
  DEFAULT_RULES_SHARED,
  DEFAULT_RULES_TS,
} from '../constants/defaultConfig.js';

/** Options for {@link createConfigTs}. */
export interface CreateConfigTsOptions {
  /**
   * Extra globs for files outside `tsconfig.json`; the empty array adds none.
   *
   * @defaultValue `[]`
   */
  allowDefaultProject?: string[];

  /**
   * File globs to apply the strict, type-checked TypeScript lint configuration to.
   *
   * @defaultValue All `.ts`, `.mts`, `.cts`, and `.tsx` files
   */
  files?: string[];

  /**
   * Additional globals for TypeScript files, merged with the preset's Node.js globals.
   *
   * @remarks
   * Merges entries with {@link DEFAULT_GLOBALS}; same-named entries override preset values.
   */
  globals?: Linter.Globals;

  /**
   * Globs that this preset skips while other configs can still lint them; none by default.
   *
   * @defaultValue `[]`
   */
  ignores?: string[];

  /**
   * Additional plugins for TypeScript files, merged with the preset's plugins.
   *
   * @remarks
   * Merges entries with {@link DEFAULT_PLUGINS_TS}; same-named entries override preset values.
   */
  plugins?: Record<string, Plugin>;

  /**
   * Additional rules for TypeScript files, merged with the preset's rules.
   *
   * @remarks
   * Merges entries with {@link DEFAULT_RULES_SHARED} and {@link DEFAULT_RULES_TS};
   * same-named entries override preset values.
   */
  rules?: Linter.RulesRecord;

  /** Root for resolving `tsconfig.json`; usually `import.meta.dirname`. */
  tsconfigRootDir?: string;
}

/**
 * Creates a flat config for strict, type-checked TypeScript files with
 * ESLint recommended, strict type-checked, and stylistic type-checked rules.
 *
 * @param options - See {@link CreateConfigTsOptions}.
 */
export function createConfigTs({
  allowDefaultProject = [],
  files = DEFAULT_FILES_TS,
  globals,
  ignores = [],
  plugins,
  rules,
  tsconfigRootDir,
}: CreateConfigTsOptions = {}): Config[] {
  return defineConfig([
    {
      name: 'preset/ts',
      extends: [
        eslint.configs.recommended,
        tseslint.configs.strictTypeChecked,
        tseslint.configs.stylisticTypeChecked,
      ],
      files,
      ignores,
      languageOptions: {
        globals: {
          ...DEFAULT_GLOBALS,
          ...globals,
        },
        parserOptions: {
          projectService: {
            allowDefaultProject,
          },
          tsconfigRootDir,
        },
      },
      plugins: {
        ...DEFAULT_PLUGINS_TS,
        ...plugins,
      },
      rules: {
        ...DEFAULT_RULES_SHARED,
        ...DEFAULT_RULES_TS,
        ...rules,
      },
    },
  ]);
}
