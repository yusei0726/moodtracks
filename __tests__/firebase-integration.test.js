/**
 * Validation test for Task 1.3: Firebase SDK Integration
 *
 * This test verifies:
 * - Firebase configuration files exist
 * - Firebase SDKs are installed in mobile/package.json
 * - firebase.ts service file exists and exports correct services
 * - Environment variables are configured
 */

const fs = require('fs');
const path = require('path');

describe('Task 1.3: Firebase SDK Integration', () => {
  const rootDir = path.join(__dirname, '..');
  const mobileDir = path.join(rootDir, 'mobile');

  describe('Firebase Configuration Files', () => {
    test('should have firebase.json', () => {
      expect(fs.existsSync(path.join(rootDir, 'firebase.json'))).toBe(true);
      const config = JSON.parse(fs.readFileSync(path.join(rootDir, 'firebase.json'), 'utf8'));
      expect(config.firestore).toBeDefined();
      expect(config.storage).toBeDefined();
      expect(config.functions).toBeDefined();
      expect(config.emulators).toBeDefined();
    });

    test('should have .firebaserc', () => {
      expect(fs.existsSync(path.join(rootDir, '.firebaserc'))).toBe(true);
      const config = JSON.parse(fs.readFileSync(path.join(rootDir, '.firebaserc'), 'utf8'));
      expect(config.projects.default).toBe('moodtracks-mvp');
    });

    test('should have firestore.rules', () => {
      expect(fs.existsSync(path.join(rootDir, 'firestore.rules'))).toBe(true);
    });

    test('should have firestore.indexes.json', () => {
      expect(fs.existsSync(path.join(rootDir, 'firestore.indexes.json'))).toBe(true);
    });

    test('should have storage.rules', () => {
      expect(fs.existsSync(path.join(rootDir, 'storage.rules'))).toBe(true);
    });
  });

  describe('Firebase Emulator Configuration', () => {
    let firebaseConfig;

    beforeAll(() => {
      firebaseConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'firebase.json'), 'utf8'));
    });

    test('should configure Auth emulator on port 9099', () => {
      expect(firebaseConfig.emulators.auth.port).toBe(9099);
    });

    test('should configure Firestore emulator on port 8080', () => {
      expect(firebaseConfig.emulators.firestore.port).toBe(8080);
    });

    test('should configure Storage emulator on port 9199', () => {
      expect(firebaseConfig.emulators.storage.port).toBe(9199);
    });

    test('should configure Functions emulator on port 5001', () => {
      expect(firebaseConfig.emulators.functions.port).toBe(5001);
    });

    test('should enable Emulator UI on port 4000', () => {
      expect(firebaseConfig.emulators.ui.enabled).toBe(true);
      expect(firebaseConfig.emulators.ui.port).toBe(4000);
    });
  });

  describe('Firebase SDKs in mobile/package.json', () => {
    let packageJson;

    beforeAll(() => {
      const packagePath = path.join(mobileDir, 'package.json');
      packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    });

    test('should have @react-native-firebase/app', () => {
      expect(packageJson.dependencies['@react-native-firebase/app']).toBeDefined();
    });

    test('should have @react-native-firebase/auth', () => {
      expect(packageJson.dependencies['@react-native-firebase/auth']).toBeDefined();
    });

    test('should have @react-native-firebase/firestore', () => {
      expect(packageJson.dependencies['@react-native-firebase/firestore']).toBeDefined();
    });

    test('should have @react-native-firebase/storage', () => {
      expect(packageJson.dependencies['@react-native-firebase/storage']).toBeDefined();
    });

    test('should have @react-native-firebase/messaging', () => {
      expect(packageJson.dependencies['@react-native-firebase/messaging']).toBeDefined();
    });

    test('should have @react-native-firebase/functions', () => {
      expect(packageJson.dependencies['@react-native-firebase/functions']).toBeDefined();
    });

    test('should have @react-native-async-storage/async-storage', () => {
      expect(packageJson.dependencies['@react-native-async-storage/async-storage']).toBeDefined();
    });
  });

  describe('Firebase Service File', () => {
    test('should have firebase.ts in mobile/src/services/', () => {
      expect(fs.existsSync(path.join(mobileDir, 'src/services/firebase.ts'))).toBe(true);
    });

    test('firebase.ts should export required services', () => {
      const firebaseContent = fs.readFileSync(
        path.join(mobileDir, 'src/services/firebase.ts'),
        'utf8'
      );

      // Check for exported services
      expect(firebaseContent).toMatch(/export.*firebaseAuth/);
      expect(firebaseContent).toMatch(/export.*firebaseFirestore/);
      expect(firebaseContent).toMatch(/export.*firebaseStorage/);
      expect(firebaseContent).toMatch(/export.*firebaseMessaging/);
      expect(firebaseContent).toMatch(/export.*firebaseFunctions/);
    });

    test('firebase.ts should have initializeFirebase function', () => {
      const firebaseContent = fs.readFileSync(
        path.join(mobileDir, 'src/services/firebase.ts'),
        'utf8'
      );
      expect(firebaseContent).toMatch(/export.*initializeFirebase/);
    });

    test('firebase.ts should have useFirebaseEmulators function', () => {
      const firebaseContent = fs.readFileSync(
        path.join(mobileDir, 'src/services/firebase.ts'),
        'utf8'
      );
      expect(firebaseContent).toMatch(/export.*useFirebaseEmulators/);
    });
  });

  describe('Environment Variables', () => {
    test('should have .env.example', () => {
      expect(fs.existsSync(path.join(mobileDir, '.env.example'))).toBe(true);
      const envExample = fs.readFileSync(path.join(mobileDir, '.env.example'), 'utf8');
      expect(envExample).toMatch(/FIREBASE_API_KEY/);
      expect(envExample).toMatch(/FIREBASE_PROJECT_ID/);
      expect(envExample).toMatch(/MAPBOX_ACCESS_TOKEN/);
    });

    test('should have .env.development', () => {
      expect(fs.existsSync(path.join(mobileDir, '.env.development'))).toBe(true);
    });

    test('.env.production should be in .gitignore', () => {
      const gitignore = fs.readFileSync(path.join(rootDir, '.gitignore'), 'utf8');
      expect(gitignore).toMatch(/\.env\.production/);
    });
  });

  describe('Security Rules', () => {
    test('firestore.rules should have basic security rules', () => {
      const rules = fs.readFileSync(path.join(rootDir, 'firestore.rules'), 'utf8');
      expect(rules).toMatch(/users/);
      expect(rules).toMatch(/moments/);
      expect(rules).toMatch(/reactions/);
      expect(rules).toMatch(/cityStats/);
    });

    test('storage.rules should restrict uploads to 50MB', () => {
      const rules = fs.readFileSync(path.join(rootDir, 'storage.rules'), 'utf8');
      expect(rules).toMatch(/50.*1024.*1024/);
    });

    test('storage.rules should only allow image/video uploads', () => {
      const rules = fs.readFileSync(path.join(rootDir, 'storage.rules'), 'utf8');
      expect(rules).toMatch(/image\/.*\|video\/.*/);
    });
  });
});
