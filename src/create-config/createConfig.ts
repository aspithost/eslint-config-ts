import {
  type Config, globalIgnores as _globalIgnores, defineConfig,
} from 'eslint/config';

import {
  DEFAULT_GLOBAL_IGNORES,
} from '../constants/defaultConfig.js';
import { type CreateConfigJsOptions, createConfigJs } from '../create-config-js/createConfigJs.js';
import { type CreateConfigTsOptions, createConfigTs } from '../create-config-ts/createConfigTs.js';

/** Options for {@link createConfig}. */
export interface CreateConfigOptions {
  /**
   * Globs that this config and later configs ignore: `build`, `coverage`, and `dist` directories.
   *
   * @defaultValue `build`, `coverage`, and `dist` directories at any depth
   */
  globalIgnores?: string[];

  /**
   * Options for the JavaScript preset, passed to {@link createConfigJs}.
   *
   * See {@link CreateConfigJsOptions} for the available options and their defaults.
   */
  js?: CreateConfigJsOptions;

  /**
   * Options for the TypeScript preset, passed to {@link createConfigTs}.
   *
   * See {@link CreateConfigTsOptions} for the available options and their defaults.
   */
  ts?: CreateConfigTsOptions;
}

/**
 * Creates a shared flat config: strict type-checked TS plus plain JS,
 * both with stylistic rules.
 *
 * @param options - See {@link CreateConfigOptions}.
 */
export function createConfig({
  globalIgnores = DEFAULT_GLOBAL_IGNORES,
  js: {
    files: filesJs,
    globals: globalsJs,
    ignores: ignoresJs = [],
    plugins: pluginsJs,
    rules: rulesJs,
  } = {},
  ts: {
    allowDefaultProject,
    files: filesTs,
    globals: globalsTs,
    ignores: ignoresTs = [],
    plugins: pluginsTs,
    rules: rulesTs,
    tsconfigRootDir,
  } = {},
}: CreateConfigOptions = {}): Config[] {
  return defineConfig([
    _globalIgnores(globalIgnores),
    ...createConfigTs({
      allowDefaultProject,
      files: filesTs,
      globals: globalsTs,
      ignores: ignoresTs,
      plugins: pluginsTs,
      rules: rulesTs,
      tsconfigRootDir,
    }),
    ...createConfigJs({
      files: filesJs,
      globals: globalsJs,
      ignores: ignoresJs,
      plugins: pluginsJs,
      rules: rulesJs,
    }),
  ]);
}
