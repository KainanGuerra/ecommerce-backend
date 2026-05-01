// backend/jest.config.ts
import type { Config } from '@jest/types';

const config: Config.InitialOptions = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: 'src',
  testEnvironment: 'node',
  transform: {
    '^.+\.(t|j)s$': 'ts-jest',
  },
  // Global setup/teardown if needed for all tests
  // globalSetup: '<rootDir>/test/global-setup.ts',
  // globalTeardown: '<rootDir>/test/global-teardown.ts',
};

export default config;
