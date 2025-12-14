/**
 * Validation test for Task 2.1: Firebase Authentication Implementation
 *
 * This test verifies:
 * - Google OAuth and Apple Sign-In authentication flows
 * - SignInScreen component creation
 * - Authentication state management (React Context)
 * - Secure token storage (AsyncStorage)
 */

const fs = require('fs');
const path = require('path');

describe('Task 2.1: Firebase Authentication Implementation', () => {
  const rootDir = path.join(__dirname, '..');
  const mobileDir = path.join(rootDir, 'mobile');
  const srcDir = path.join(mobileDir, 'src');

  describe('Type Definitions', () => {
    test('should have types/auth.ts with User interface', () => {
      const authTypesPath = path.join(srcDir, 'types/auth.ts');
      expect(fs.existsSync(authTypesPath)).toBe(true);

      const content = fs.readFileSync(authTypesPath, 'utf8');
      expect(content).toMatch(/interface\s+User/);
      expect(content).toMatch(/authId.*string/);
      expect(content).toMatch(/username.*string/);
    });

    test('should have types/auth.ts with AuthState interface', () => {
      const authTypesPath = path.join(srcDir, 'types/auth.ts');
      const content = fs.readFileSync(authTypesPath, 'utf8');
      expect(content).toMatch(/interface\s+AuthState/);
      expect(content).toMatch(/user.*User.*null/);
      expect(content).toMatch(/isAuthenticated.*boolean/);
      expect(content).toMatch(/isLoading.*boolean/);
    });
  });

  describe('Authentication Context', () => {
    test('should have contexts/AuthContext.tsx', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      expect(fs.existsSync(authContextPath)).toBe(true);
    });

    test('AuthContext should export AuthProvider', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      const content = fs.readFileSync(authContextPath, 'utf8');
      expect(content).toMatch(/export.*AuthProvider/);
    });

    test('AuthContext should export useAuth hook', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      const content = fs.readFileSync(authContextPath, 'utf8');
      expect(content).toMatch(/export.*useAuth/);
    });

    test('AuthContext should implement signInWithEmail', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      const content = fs.readFileSync(authContextPath, 'utf8');
      expect(content).toMatch(/signInWithEmail/);
    });

    test('AuthContext should implement signUpWithEmail', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      const content = fs.readFileSync(authContextPath, 'utf8');
      expect(content).toMatch(/signUpWithEmail/);
    });

    test('AuthContext should implement signInWithGoogle', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      const content = fs.readFileSync(authContextPath, 'utf8');
      expect(content).toMatch(/signInWithGoogle/);
    });

    test('AuthContext should implement signInWithApple', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      const content = fs.readFileSync(authContextPath, 'utf8');
      expect(content).toMatch(/signInWithApple/);
    });

    test('AuthContext should implement signOut', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      const content = fs.readFileSync(authContextPath, 'utf8');
      expect(content).toMatch(/signOut/);
    });

    test('AuthContext should use Firebase Auth state listener', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      const content = fs.readFileSync(authContextPath, 'utf8');
      expect(content).toMatch(/onAuthStateChanged/);
    });
  });

  describe('SignIn Screen', () => {
    test('should have screens/SignInScreen.tsx', () => {
      const signInScreenPath = path.join(srcDir, 'screens/SignInScreen.tsx');
      expect(fs.existsSync(signInScreenPath)).toBe(true);
    });

    test('SignInScreen should render Google sign-in button', () => {
      const signInScreenPath = path.join(srcDir, 'screens/SignInScreen.tsx');
      const content = fs.readFileSync(signInScreenPath, 'utf8');
      expect(content).toMatch(/Google|google/);
      expect(content).toMatch(/signInWithGoogle/);
    });

    test('SignInScreen should render Apple sign-in button', () => {
      const signInScreenPath = path.join(srcDir, 'screens/SignInScreen.tsx');
      const content = fs.readFileSync(signInScreenPath, 'utf8');
      expect(content).toMatch(/Apple|apple/);
      expect(content).toMatch(/signInWithApple/);
    });

    test('SignInScreen should use useAuth hook', () => {
      const signInScreenPath = path.join(srcDir, 'screens/SignInScreen.tsx');
      const content = fs.readFileSync(signInScreenPath, 'utf8');
      expect(content).toMatch(/useAuth/);
    });

    test('SignInScreen should handle loading state', () => {
      const signInScreenPath = path.join(srcDir, 'screens/SignInScreen.tsx');
      const content = fs.readFileSync(signInScreenPath, 'utf8');
      expect(content).toMatch(/isLoading|loading/);
    });

    test('SignInScreen should have email input field', () => {
      const signInScreenPath = path.join(srcDir, 'screens/SignInScreen.tsx');
      const content = fs.readFileSync(signInScreenPath, 'utf8');
      expect(content).toMatch(/email|Email/);
      expect(content).toMatch(/TextInput/);
    });

    test('SignInScreen should have password input field', () => {
      const signInScreenPath = path.join(srcDir, 'screens/SignInScreen.tsx');
      const content = fs.readFileSync(signInScreenPath, 'utf8');
      expect(content).toMatch(/password|Password/);
      expect(content).toMatch(/secureTextEntry/);
    });

    test('SignInScreen should toggle between sign-in and sign-up modes', () => {
      const signInScreenPath = path.join(srcDir, 'screens/SignInScreen.tsx');
      const content = fs.readFileSync(signInScreenPath, 'utf8');
      expect(content).toMatch(/signin|signup/i);
    });
  });

  describe('Token Storage', () => {
    test('should have services/storage.ts for token management', () => {
      const storagePath = path.join(srcDir, 'services/storage.ts');
      expect(fs.existsSync(storagePath)).toBe(true);
    });

    test('storage.ts should export saveAuthToken function', () => {
      const storagePath = path.join(srcDir, 'services/storage.ts');
      const content = fs.readFileSync(storagePath, 'utf8');
      expect(content).toMatch(/export.*saveAuthToken/);
    });

    test('storage.ts should export getAuthToken function', () => {
      const storagePath = path.join(srcDir, 'services/storage.ts');
      const content = fs.readFileSync(storagePath, 'utf8');
      expect(content).toMatch(/export.*getAuthToken/);
    });

    test('storage.ts should export removeAuthToken function', () => {
      const storagePath = path.join(srcDir, 'services/storage.ts');
      const content = fs.readFileSync(storagePath, 'utf8');
      expect(content).toMatch(/export.*removeAuthToken/);
    });

    test('storage.ts should use AsyncStorage', () => {
      const storagePath = path.join(srcDir, 'services/storage.ts');
      const content = fs.readFileSync(storagePath, 'utf8');
      expect(content).toMatch(/@react-native-async-storage\/async-storage/);
    });

    test('storage.ts should define AUTH_TOKEN_KEY constant', () => {
      const storagePath = path.join(srcDir, 'services/storage.ts');
      const content = fs.readFileSync(storagePath, 'utf8');
      expect(content).toMatch(/AUTH_TOKEN_KEY|authTokenKey/);
    });
  });

  describe('Firebase Auth Configuration', () => {
    test('firebase.ts should be configured for Google Sign-In', () => {
      const firebasePath = path.join(srcDir, 'services/firebase.ts');
      const content = fs.readFileSync(firebasePath, 'utf8');
      // Just verify Firebase Auth is imported
      expect(content).toMatch(/@react-native-firebase\/auth/);
    });

    test('firebase.ts should export firebaseAuth', () => {
      const firebasePath = path.join(srcDir, 'services/firebase.ts');
      const content = fs.readFileSync(firebasePath, 'utf8');
      expect(content).toMatch(/export.*firebaseAuth/);
    });
  });

  describe('Error Handling', () => {
    test('AuthContext should handle authentication errors', () => {
      const authContextPath = path.join(srcDir, 'contexts/AuthContext.tsx');
      const content = fs.readFileSync(authContextPath, 'utf8');
      expect(content).toMatch(/catch|error/i);
    });

    test('SignInScreen should display error messages', () => {
      const signInScreenPath = path.join(srcDir, 'screens/SignInScreen.tsx');
      const content = fs.readFileSync(signInScreenPath, 'utf8');
      expect(content).toMatch(/error/i);
    });
  });

  describe('Navigation Integration', () => {
    test('should have types/navigation.ts with navigation types', () => {
      const navTypesPath = path.join(srcDir, 'types/navigation.ts');
      expect(fs.existsSync(navTypesPath)).toBe(true);
    });

    test('navigation.ts should define AuthStackParamList', () => {
      const navTypesPath = path.join(srcDir, 'types/navigation.ts');
      const content = fs.readFileSync(navTypesPath, 'utf8');
      expect(content).toMatch(/AuthStackParamList|AuthStack/);
    });
  });
});
