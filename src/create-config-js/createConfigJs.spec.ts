import { defineConfig } from 'eslint/config';

import {
  DEFAULT_FILES_JS, DEFAULT_GLOBALS, DEFAULT_PLUGINS_JS, DEFAULT_RULES_JS, DEFAULT_RULES_SHARED,
} from '../constants/defaultConfig.js';

import { createConfigJs } from './createConfigJs.js';

vi.mock('eslint/config', () => ({
  defineConfig: vi.fn(),
}));

describe('createConfigJs', () => {
  it('should create a config with default presets', () => {
    createConfigJs();

    expect(vi.mocked(defineConfig)).toHaveBeenCalledExactlyOnceWith([
      expect.objectContaining({
        name: 'preset/js',
        files: DEFAULT_FILES_JS,
        languageOptions: {
          globals: DEFAULT_GLOBALS,
        },
        plugins: DEFAULT_PLUGINS_JS,
        rules: {
          ...DEFAULT_RULES_SHARED,
          ...DEFAULT_RULES_JS,
        },
      }),
    ]);
  });

  it('should merge additional globals, plugins, and rules with the defaults', () => {
    const globals = { window: 'readonly' } as const;
    const plugins = { custom: {} };
    const rules = { 'custom/rule': 'error' } as const;

    createConfigJs({
      globals,
      plugins,
      rules,
    });

    expect(vi.mocked(defineConfig)).toHaveBeenCalledExactlyOnceWith([
      expect.objectContaining({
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
      }),
    ]);
  });
});
