/**
 * Validation test for Task 1.1: Monorepo structure and workspace setup
 *
 * This test verifies:
 * - Root package.json exists with correct workspace configuration
 * - mobile/, functions/, shared/ directories exist
 * - Each workspace has package.json and tsconfig.json
 * - Root scripts are configured correctly
 */

const fs = require('fs');
const path = require('path');

describe('Task 1.1: Monorepo Structure', () => {
  const rootDir = path.join(__dirname, '..');

  describe('Root package.json', () => {
    let rootPackage;

    beforeAll(() => {
      const packagePath = path.join(rootDir, 'package.json');
      expect(fs.existsSync(packagePath)).toBe(true);
      rootPackage = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    });

    test('should have correct name', () => {
      expect(rootPackage.name).toBe('moodtracks-monorepo');
    });

    test('should be private', () => {
      expect(rootPackage.private).toBe(true);
    });

    test('should have workspaces configured', () => {
      expect(rootPackage.workspaces).toEqual(['mobile', 'functions']);
    });

    test('should have required scripts', () => {
      expect(rootPackage.scripts).toHaveProperty('mobile:start');
      expect(rootPackage.scripts).toHaveProperty('mobile:ios');
      expect(rootPackage.scripts).toHaveProperty('mobile:android');
      expect(rootPackage.scripts).toHaveProperty('functions:dev');
      expect(rootPackage.scripts).toHaveProperty('functions:deploy');
      expect(rootPackage.scripts).toHaveProperty('functions:logs');
    });

    test('should have TypeScript as devDependency', () => {
      expect(rootPackage.devDependencies).toHaveProperty('typescript');
      expect(rootPackage.devDependencies.typescript).toMatch(/^\^5\.3\./);
    });
  });

  describe('Directory structure', () => {
    test('mobile/ directory should exist', () => {
      expect(fs.existsSync(path.join(rootDir, 'mobile'))).toBe(true);
    });

    test('functions/ directory should exist', () => {
      expect(fs.existsSync(path.join(rootDir, 'functions'))).toBe(true);
    });

    test('shared/ directory should exist', () => {
      expect(fs.existsSync(path.join(rootDir, 'shared'))).toBe(true);
    });
  });

  describe('Mobile workspace', () => {
    const mobileDir = path.join(rootDir, 'mobile');
    let mobilePackage;

    beforeAll(() => {
      const packagePath = path.join(mobileDir, 'package.json');
      if (fs.existsSync(packagePath)) {
        mobilePackage = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
      }
    });

    test('should have package.json', () => {
      expect(fs.existsSync(path.join(mobileDir, 'package.json'))).toBe(true);
    });

    test('should have tsconfig.json', () => {
      expect(fs.existsSync(path.join(mobileDir, 'tsconfig.json'))).toBe(true);
    });

    test('package.json should have correct name', () => {
      expect(mobilePackage.name).toBe('moodtracks-mobile');
    });

    test('package.json should be private', () => {
      expect(mobilePackage.private).toBe(true);
    });
  });

  describe('Functions workspace', () => {
    const functionsDir = path.join(rootDir, 'functions');
    let functionsPackage;

    beforeAll(() => {
      const packagePath = path.join(functionsDir, 'package.json');
      if (fs.existsSync(packagePath)) {
        functionsPackage = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
      }
    });

    test('should have package.json', () => {
      expect(fs.existsSync(path.join(functionsDir, 'package.json'))).toBe(true);
    });

    test('should have tsconfig.json', () => {
      expect(fs.existsSync(path.join(functionsDir, 'tsconfig.json'))).toBe(true);
    });

    test('package.json should have correct name', () => {
      expect(functionsPackage.name).toBe('moodtracks-functions');
    });

    test('package.json should be private', () => {
      expect(functionsPackage.private).toBe(true);
    });
  });

  describe('Shared workspace', () => {
    const sharedDir = path.join(rootDir, 'shared');
    let sharedPackage;

    beforeAll(() => {
      const packagePath = path.join(sharedDir, 'package.json');
      if (fs.existsSync(packagePath)) {
        sharedPackage = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
      }
    });

    test('should have package.json', () => {
      expect(fs.existsSync(path.join(sharedDir, 'package.json'))).toBe(true);
    });

    test('should have tsconfig.json', () => {
      expect(fs.existsSync(path.join(sharedDir, 'tsconfig.json'))).toBe(true);
    });

    test('package.json should have correct name', () => {
      expect(sharedPackage.name).toBe('moodtracks-shared');
    });

    test('package.json should be private', () => {
      expect(sharedPackage.private).toBe(true);
    });
  });
});
