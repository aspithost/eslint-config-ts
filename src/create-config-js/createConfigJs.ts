import type { Plugin } from '@eslint/core';
import eslint from '@eslint/js';
import type { Linter } from 'eslint';
import {
  type Config,
  defineConfig,
} from 'eslint/config';
import jsdoc from 'eslint-plugin-jsdoc';

import {
  DEFAULT_FILES_JS,
  DEFAULT_GLOBALS,
  DEFAULT_PLUGINS_JS,
  DEFAULT_RULES_JS,
  DEFAULT_RULES_SHARED,
} from '../constants/defaultConfig.js';

/** Options for {@link createConfigJs}. */
export interface CreateConfigJsOptions {
  /**
   * File globs to apply the lint configuration to.
   *
   * @defaultValue All `.js`, `.mjs`, `.cjs`, and `.jsx` files
   */
  files?: string[];

  /**
   * Additional globals for JavaScript files, merged with the preset's Node.js globals.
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
   * Additional plugins for JavaScript files, merged with the preset's plugins.
   *
   * @remarks
   * Merges entries with {@link DEFAULT_PLUGINS_JS}; same-named entries override preset values.
   */
  plugins?: Record<string, Plugin>;

  /**
   * Additional rules for JavaScript files, merged with the preset's rules.
   *
   * @remarks
   * Merges entries with {@link DEFAULT_RULES_SHARED} and {@link DEFAULT_RULES_JS};
   * same-named entries override preset values.
   */
  rules?: Linter.RulesRecord;
}

/**
 * Creates a flat config for JavaScript files with ESLint recommended,
 * JSDoc recommended, and shared stylistic rules.
 *
 * @param options - See {@link CreateConfigJsOptions}.
 */
export function createConfigJs({
  files = DEFAULT_FILES_JS,
  globals,
  ignores = [],
  plugins,
  rules,
}: CreateConfigJsOptions = {}): Config[] {
  return defineConfig([
    {
      name: 'preset/js',
      extends: [
        eslint.configs.recommended,
        jsdoc.configs['flat/recommended'],
      ],
      files,
      ignores,
      languageOptions: {
        globals: {
          ...DEFAULT_GLOBALS,
          ...globals,
        },
      },
      plugins: {
        ...DEFAULT_PLUGINS_JS,
        ...plugins,
      },
      rules: {
        ...DEFAULT_RULES_SHARED,
        ...DEFAULT_RULES_JS,
        ...rules,
      },
    },
  ]);
}
