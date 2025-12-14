# Suggested Commands

## Common Development Workflows

### Initial Setup
```bash
# Clone and install
git clone <repo-url>
cd moodtracks
npm install

# Install mobile dependencies
cd mobile
npm install

# iOS only (macOS)
cd ios && pod install && cd ..
```

### Development

#### Start Firebase Emulator (Backend)
```bash
# From project root
docker-compose up firebase-emulator

# Or in background
docker-compose up -d firebase-emulator

# Stop emulator
docker-compose down
```

#### Run Mobile App
```bash
# From project root
npm run mobile:start        # Start Metro bundler

# In separate terminal
npm run mobile:ios          # Run on iOS simulator (macOS only)
npm run mobile:android      # Run on Android emulator
```

#### Cloud Functions
```bash
npm run functions:dev       # Start local development server
npm run functions:deploy    # Deploy to Firebase
npm run functions:logs      # View production logs
```

### Testing
```bash
# Run all tests
npm test

# Run specific test file
npm test -- __tests__/firebase-integration.test.js

# Watch mode
npm test -- --watch

# Coverage
npm test -- --coverage
```

### Code Quality
```bash
# Lint (from mobile/ directory)
cd mobile
npm run lint

# Auto-fix linting issues
npm run lint -- --fix

# Format with Prettier (if configured)
npx prettier --write "src/**/*.{ts,tsx}"
```

### Git Workflow
```bash
# Check status
git status

# Stage changes
git add .

# Commit (use conventional commits)
git commit -m "feat: add feature description"

# Push
git push
```

### Firebase Operations
```bash
# Initialize Firebase (if needed)
firebase init

# Deploy Firestore rules
firebase deploy --only firestore:rules

# Deploy Storage rules
firebase deploy --only storage

# Deploy Firestore indexes
firebase deploy --only firestore:indexes

# Deploy all
firebase deploy

# View emulator UI
# http://localhost:4000
```

### Makefile Shortcuts
```bash
make help           # Show all available commands
make install        # Install all dependencies
make dev-backend    # Start Firebase emulator
make dev-mobile     # Start Metro bundler
make test           # Run all tests
```

### Kiro Spec Commands
```bash
# Check specification status
/kiro:spec-status moodtracks-mvp

# Generate tasks for a feature
/kiro:spec-tasks <feature-name>

# Implement specific tasks
/kiro:spec-impl moodtracks-mvp <task-numbers>

# Validate implementation
/kiro:validate-impl moodtracks-mvp
```

## Environment Management
```bash
# Development (uses Firebase Emulator)
export NODE_ENV=development

# Production (uses real Firebase project)
export NODE_ENV=production
```

## Troubleshooting

### React Native Build Issues
```bash
# iOS build fails
cd mobile/ios
pod deintegrate
pod install
cd ../..

# Android build fails
cd mobile/android
./gradlew clean
cd ../..

# Clear Metro cache
cd mobile
npx react-native start --reset-cache
```

### Firebase Emulator Issues
```bash
# Check emulator status
docker-compose ps

# View emulator logs
docker-compose logs firebase-emulator

# Restart emulator
docker-compose restart firebase-emulator
```

### Node Modules Issues
```bash
# Clean install
rm -rf node_modules mobile/node_modules functions/node_modules
npm install
cd mobile && npm install && cd ..
cd functions && npm install && cd ..
```

## Important File Paths
- Firebase config: `firebase.json`
- Firestore rules: `firestore.rules`
- Storage rules: `storage.rules`
- Mobile env vars: `mobile/.env.development`, `mobile/.env.production`
- Task list: `.kiro/specs/moodtracks-mvp/tasks.md`
- Setup guide: `FIREBASE_SETUP.md`
