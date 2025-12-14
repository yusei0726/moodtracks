# Code Style and Conventions

## TypeScript
- **Version**: 5.3+
- **Strict mode**: Enabled
- **Target**: ES2021
- Use explicit types for function parameters and return values
- Prefer interfaces over type aliases for object shapes
- Use `unknown` instead of `any` when type is truly unknown

## React Native / React
- **Version**: React Native 0.73.0, React 18.2.0
- Functional components with hooks (no class components)
- Use TypeScript for all components
- Props interfaces should be named `{ComponentName}Props`
- Use `React.FC` or explicit typing for components

## ESLint
- **Config**: `@react-native` (official React Native ESLint config)
- Configuration file: `mobile/.eslintrc.js`
- Run with: `npm run lint` (in mobile directory)

## Prettier
Configuration (from `mobile/.prettierrc.js`):
```javascript
{
  arrowParens: 'avoid',        // (x) => x instead of (x) => x
  bracketSameLine: true,       // <Component> instead of <Component
  bracketSpacing: false,       // {foo} instead of { foo }
  singleQuote: true,           // 'string' instead of "string"
  trailingComma: 'all',        // Always add trailing commas
}
```

## Naming Conventions
- **Files**: camelCase for utilities, PascalCase for components
  - Components: `MyComponent.tsx`
  - Services: `firebase.ts`, `location.ts`
  - Types: `database.ts`, `navigation.ts`
- **Variables/Functions**: camelCase (`getCurrentLocation`, `userId`)
- **Components**: PascalCase (`MapScreen`, `MomentCard`)
- **Interfaces/Types**: PascalCase (`User`, `Moment`, `TimeCategory`)
- **Constants**: UPPER_SNAKE_CASE (`MAPBOX_STYLES`, `API_KEY`)

## Firebase Conventions
- Service instances exported from `mobile/src/services/firebase.ts`:
  - `firebaseAuth` - Firebase Auth instance
  - `firebaseFirestore` - Firestore instance
  - `firebaseStorage` - Storage instance
  - `firebaseMessaging` - FCM instance
  - `firebaseFunctions` - Cloud Functions client
- Firestore collections: lowercase (`users`, `moments`, `reactions`, `cityStats`)
- Document fields: camelCase (`userId`, `cityName`, `timeCategory`)

## Git Commit Messages
- Follow conventional commits format when possible
- Prefix with emoji: 🤖 Generated with Claude Code
- Include co-author: `Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>`
- Use imperative mood: "Add feature" not "Added feature"

## File Organization
- One component per file
- Co-locate tests with implementation (when applicable)
- Export from index files for cleaner imports
- Keep files under 300 lines when possible

## Comments and Documentation
- Add JSDoc comments for public APIs
- Use inline comments sparingly - prefer self-documenting code
- Document "why" not "what" when commenting
- Keep README.md and FIREBASE_SETUP.md up to date
