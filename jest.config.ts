import type { Config } from 'jest';
import { createDefaultEsmPreset, pathsToModuleNameMapper } from 'ts-jest';

const presetConfig = createDefaultEsmPreset({
  //...options
});

export default {
  ...presetConfig,
  moduleNameMapper: {
    '^utils$': '<rootDir>/src/utils',
    '^utils/(.*)$': '<rootDir>/src/utils/$1',
  },
} satisfies Config;
