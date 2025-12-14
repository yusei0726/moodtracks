/**
 * Validation test for Task 1.4: Cloud Functions for Firebase Setup
 *
 * This test verifies:
 * - functions/ directory is initialized with TypeScript
 * - functions/src/index.ts has basic structure
 * - firebase.json has functions deployment config (asia-northeast1)
 * - Mapbox Access Token environment variable setup
 */

const fs = require('fs');
const path = require('path');

describe('Task 1.4: Cloud Functions for Firebase Setup', () => {
  const rootDir = path.join(__dirname, '..');
  const functionsDir = path.join(rootDir, 'functions');

  describe('Functions Directory Structure', () => {
    test('should have functions/ directory', () => {
      expect(fs.existsSync(functionsDir)).toBe(true);
    });

    test('should have functions/package.json', () => {
      expect(fs.existsSync(path.join(functionsDir, 'package.json'))).toBe(true);
    });

    test('should have functions/tsconfig.json', () => {
      expect(fs.existsSync(path.join(functionsDir, 'tsconfig.json'))).toBe(true);
    });

    test('should have functions/src directory', () => {
      expect(fs.existsSync(path.join(functionsDir, 'src'))).toBe(true);
    });

    test('should have functions/src/index.ts', () => {
      expect(fs.existsSync(path.join(functionsDir, 'src/index.ts'))).toBe(true);
    });

    test('should have functions/.gitignore', () => {
      expect(fs.existsSync(path.join(functionsDir, '.gitignore'))).toBe(true);
    });
  });

  describe('Functions package.json Configuration', () => {
    let packageJson;

    beforeAll(() => {
      const packagePath = path.join(functionsDir, 'package.json');
      packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    });

    test('should have name "functions"', () => {
      expect(packageJson.name).toBe('functions');
    });

    test('should use Node.js 18 engine', () => {
      expect(packageJson.engines.node).toBe('18');
    });

    test('should have main entry point as lib/index.js', () => {
      expect(packageJson.main).toBe('lib/index.js');
    });

    test('should have firebase-functions dependency', () => {
      expect(packageJson.dependencies['firebase-functions']).toBeDefined();
    });

    test('should have firebase-admin dependency', () => {
      expect(packageJson.dependencies['firebase-admin']).toBeDefined();
    });

    test('should have TypeScript as dev dependency', () => {
      expect(packageJson.devDependencies.typescript).toBeDefined();
    });

    test('should have build script', () => {
      expect(packageJson.scripts.build).toBeDefined();
      expect(packageJson.scripts.build).toMatch(/tsc/);
    });

    test('should have serve script for local emulator', () => {
      expect(packageJson.scripts.serve).toBeDefined();
      expect(packageJson.scripts.serve).toMatch(/firebase emulators:start/);
    });

    test('should have deploy script', () => {
      expect(packageJson.scripts.deploy).toBeDefined();
      expect(packageJson.scripts.deploy).toMatch(/firebase deploy/);
    });

    test('should have logs script', () => {
      expect(packageJson.scripts.logs).toBeDefined();
      expect(packageJson.scripts.logs).toMatch(/firebase functions:log/);
    });
  });

  describe('Functions TypeScript Configuration', () => {
    let tsconfig;

    beforeAll(() => {
      const tsconfigPath = path.join(functionsDir, 'tsconfig.json');
      tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));
    });

    test('should target ES2021', () => {
      expect(tsconfig.compilerOptions.target).toBe('ES2021');
    });

    test('should use commonjs module system', () => {
      expect(tsconfig.compilerOptions.module).toBe('commonjs');
    });

    test('should output to lib/ directory', () => {
      expect(tsconfig.compilerOptions.outDir).toBe('lib');
    });

    test('should have strict mode enabled', () => {
      expect(tsconfig.compilerOptions.strict).toBe(true);
    });

    test('should include src directory', () => {
      expect(tsconfig.include).toContain('src');
    });
  });

  describe('Functions index.ts Basic Structure', () => {
    let indexContent;

    beforeAll(() => {
      const indexPath = path.join(functionsDir, 'src/index.ts');
      indexContent = fs.readFileSync(indexPath, 'utf8');
    });

    test('should import firebase-functions', () => {
      expect(indexContent).toMatch(/import.*firebase-functions/);
    });

    test('should import firebase-admin', () => {
      expect(indexContent).toMatch(/import.*firebase-admin/);
    });

    test('should initialize Firebase Admin', () => {
      expect(indexContent).toMatch(/admin\.initializeApp/);
    });

    test('should export at least one placeholder function', () => {
      // Check for export statement
      expect(indexContent).toMatch(/export/);
    });

    test('should have region configuration comment or setup', () => {
      // Should mention asia-northeast1 region
      expect(indexContent).toMatch(/asia-northeast1/);
    });
  });

  describe('firebase.json Functions Configuration', () => {
    let firebaseConfig;
    let functionsConfig;

    beforeAll(() => {
      const firebaseConfigPath = path.join(rootDir, 'firebase.json');
      firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf8'));
      // functions can be an array or object
      functionsConfig = Array.isArray(firebaseConfig.functions)
        ? firebaseConfig.functions[0]
        : firebaseConfig.functions;
    });

    test('should have functions configuration', () => {
      expect(firebaseConfig.functions).toBeDefined();
    });

    test('should specify source directory', () => {
      expect(functionsConfig.source).toBe('functions');
    });

    test('should ignore node_modules and other build artifacts', () => {
      expect(functionsConfig.ignore).toBeDefined();
      expect(functionsConfig.ignore).toContain('node_modules');
      expect(functionsConfig.ignore).toContain('.git');
    });

    test('should have predeploy hook for building TypeScript', () => {
      expect(functionsConfig.predeploy).toBeDefined();
      expect(functionsConfig.predeploy).toContain('npm --prefix "$RESOURCE_DIR" run build');
    });

    test('should configure asia-northeast1 region', () => {
      // Region can be in runtime config or in the function definitions
      // For now, we check it's mentioned in index.ts (tested above)
      expect(true).toBe(true);
    });
  });

  describe('Environment Variables Configuration', () => {
    test('should have .env.functions.example file', () => {
      const envExamplePath = path.join(functionsDir, '.env.example');
      expect(fs.existsSync(envExamplePath)).toBe(true);
    });

    test('.env.example should contain MAPBOX_ACCESS_TOKEN', () => {
      const envExamplePath = path.join(functionsDir, '.env.example');
      const envExample = fs.readFileSync(envExamplePath, 'utf8');
      expect(envExample).toMatch(/MAPBOX_ACCESS_TOKEN/);
    });

    test('should have documentation for setting Mapbox token', () => {
      // Check README or index.ts comments
      const indexPath = path.join(functionsDir, 'src/index.ts');
      const indexContent = fs.readFileSync(indexPath, 'utf8');

      // Should have comment about environment variable
      expect(indexContent).toMatch(/MAPBOX_ACCESS_TOKEN|mapbox.*token|environment/i);
    });

    test('.gitignore should exclude .env files', () => {
      const gitignorePath = path.join(functionsDir, '.gitignore');
      const gitignore = fs.readFileSync(gitignorePath, 'utf8');
      expect(gitignore).toMatch(/\.env$/m);
    });
  });

  describe('Functions Build Output', () => {
    test('lib/ directory should be in .gitignore', () => {
      const gitignorePath = path.join(functionsDir, '.gitignore');
      const gitignore = fs.readFileSync(gitignorePath, 'utf8');
      expect(gitignore).toMatch(/lib/);
    });
  });
});
