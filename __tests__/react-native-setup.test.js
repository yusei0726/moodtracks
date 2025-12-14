/**
 * Validation test for Task 1.2: React Native project initialization
 *
 * This test verifies:
 * - React Native 0.73+ is configured in mobile/package.json
 * - TypeScript 5.3+ is configured
 * - iOS/Android build environment files exist
 * - React Navigation 6.x is installed
 * - Essential config files are present
 */

const fs = require('fs');
const path = require('path');

describe('Task 1.2: React Native Project Setup', () => {
  const mobileDir = path.join(__dirname, '..', 'mobile');

  describe('React Native Installation', () => {
    let packageJson;

    beforeAll(() => {
      const packagePath = path.join(mobileDir, 'package.json');
      expect(fs.existsSync(packagePath)).toBe(true);
      packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    });

    test('should have React Native 0.73+', () => {
      expect(packageJson.dependencies['react-native']).toBeDefined();
      expect(packageJson.dependencies['react-native']).toMatch(/^0\.73\./);
    });

    test('should have React 18.2', () => {
      expect(packageJson.dependencies.react).toBeDefined();
      expect(packageJson.dependencies.react).toMatch(/^18\.2\./);
    });

    test('should have required scripts', () => {
      expect(packageJson.scripts).toHaveProperty('start');
      expect(packageJson.scripts).toHaveProperty('ios');
      expect(packageJson.scripts).toHaveProperty('android');
      expect(packageJson.scripts).toHaveProperty('test');
    });
  });

  describe('TypeScript Configuration', () => {
    let packageJson;
    let tsConfig;

    beforeAll(() => {
      const packagePath = path.join(mobileDir, 'package.json');
      packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

      const tsConfigPath = path.join(mobileDir, 'tsconfig.json');
      expect(fs.existsSync(tsConfigPath)).toBe(true);
      tsConfig = JSON.parse(fs.readFileSync(tsConfigPath, 'utf8'));
    });

    test('should have TypeScript 5.3+', () => {
      expect(packageJson.devDependencies.typescript).toBeDefined();
      expect(packageJson.devDependencies.typescript).toMatch(/^\^5\.3\./);
    });

    test('tsconfig should extend React Native config', () => {
      expect(tsConfig.extends).toBe('@react-native/typescript-config/tsconfig.json');
    });

    test('tsconfig should have strict mode enabled', () => {
      expect(tsConfig.compilerOptions.strict).toBe(true);
    });

    test('tsconfig should have JSX set to react-native', () => {
      expect(tsConfig.compilerOptions.jsx).toBe('react-native');
    });
  });

  describe('React Navigation', () => {
    let packageJson;

    beforeAll(() => {
      const packagePath = path.join(mobileDir, 'package.json');
      packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    });

    test('should have @react-navigation/native 6.x', () => {
      expect(packageJson.dependencies['@react-navigation/native']).toBeDefined();
      expect(packageJson.dependencies['@react-navigation/native']).toMatch(/^\^6\./);
    });

    test('should have @react-navigation/native-stack', () => {
      expect(packageJson.dependencies['@react-navigation/native-stack']).toBeDefined();
    });

    test('should have @react-navigation/bottom-tabs', () => {
      expect(packageJson.dependencies['@react-navigation/bottom-tabs']).toBeDefined();
    });

    test('should have react-native-screens', () => {
      expect(packageJson.dependencies['react-native-screens']).toBeDefined();
    });

    test('should have react-native-safe-area-context', () => {
      expect(packageJson.dependencies['react-native-safe-area-context']).toBeDefined();
    });
  });

  describe('Essential Config Files', () => {
    test('should have babel.config.js', () => {
      expect(fs.existsSync(path.join(mobileDir, 'babel.config.js'))).toBe(true);
    });

    test('should have metro.config.js', () => {
      expect(fs.existsSync(path.join(mobileDir, 'metro.config.js'))).toBe(true);
    });

    test('should have .eslintrc.js', () => {
      expect(fs.existsSync(path.join(mobileDir, '.eslintrc.js'))).toBe(true);
    });

    test('should have .prettierrc.js', () => {
      expect(fs.existsSync(path.join(mobileDir, '.prettierrc.js'))).toBe(true);
    });

    test('should have app.json', () => {
      expect(fs.existsSync(path.join(mobileDir, 'app.json'))).toBe(true);
      const appJson = JSON.parse(fs.readFileSync(path.join(mobileDir, 'app.json'), 'utf8'));
      expect(appJson.name).toBe('MoodTracks');
    });

    test('should have index.js entry point', () => {
      expect(fs.existsSync(path.join(mobileDir, 'index.js'))).toBe(true);
    });

    test('should have App.tsx', () => {
      expect(fs.existsSync(path.join(mobileDir, 'App.tsx'))).toBe(true);
    });
  });

  describe('Build Dependencies', () => {
    let packageJson;

    beforeAll(() => {
      const packagePath = path.join(mobileDir, 'package.json');
      packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    });

    test('should have @react-native/babel-preset', () => {
      expect(packageJson.devDependencies['@react-native/babel-preset']).toBeDefined();
      expect(packageJson.devDependencies['@react-native/babel-preset']).toMatch(/^0\.73\./);
    });

    test('should have @react-native/metro-config', () => {
      expect(packageJson.devDependencies['@react-native/metro-config']).toBeDefined();
    });

    test('should have @react-native/typescript-config', () => {
      expect(packageJson.devDependencies['@react-native/typescript-config']).toBeDefined();
    });

    test('should have Jest configured', () => {
      expect(packageJson.devDependencies.jest).toBeDefined();
    });
  });
});
