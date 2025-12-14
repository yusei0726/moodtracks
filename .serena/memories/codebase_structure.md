# Codebase Structure

## Monorepo Layout

```
moodtracks/
├── mobile/              # React Native mobile app
│   ├── src/
│   │   ├── screens/     # Screen components (planned)
│   │   ├── components/  # Reusable UI components (planned)
│   │   ├── services/    # Business logic & API services
│   │   │   └── firebase.ts  # Firebase initialization
│   │   ├── types/       # TypeScript type definitions (planned)
│   │   └── utils/       # Utility functions (planned)
│   ├── ios/             # iOS native code
│   ├── android/         # Android native code
│   ├── package.json
│   ├── tsconfig.json
│   ├── .eslintrc.js
│   ├── .prettierrc.js
│   ├── .env.development  # Local development (emulator)
│   ├── .env.production   # Production Firebase credentials
│   └── .env.example      # Template
│
├── functions/           # Cloud Functions
│   ├── src/
│   │   └── index.ts     # Cloud Functions entry point
│   ├── package.json
│   └── tsconfig.json
│
├── shared/              # Shared types/utilities
│   └── types/           # Shared TypeScript types
│
├── __tests__/           # Test files (validation tests)
│   ├── monorepo-structure.test.js
│   ├── react-native-setup.test.js
│   └── firebase-integration.test.js
│
├── .kiro/               # Specification & Steering
│   ├── steering/        # Project-wide guidelines
│   │   ├── product_core.md
│   │   └── product_mvp.md
│   └── specs/           # Feature specifications
│       └── moodtracks-mvp/
│           ├── spec.json
│           ├── requirements.md
│           ├── design.md
│           └── tasks.md
│
├── firebase.json        # Firebase project config
├── .firebaserc          # Firebase project selection
├── firestore.rules      # Firestore security rules
├── firestore.indexes.json
├── storage.rules        # Storage security rules
├── docker-compose.yml   # Firebase Emulator setup
├── Makefile             # Common development tasks
├── package.json         # Root workspace config
└── README.md            # Project documentation
```

## Key Directories

### `/mobile/src/`
Mobile app source code. Future structure:
- `screens/` - Full-page components (MapScreen, MoodBoardScreen, etc.)
- `components/` - Reusable UI components
- `services/` - API clients, Firebase services, business logic
- `types/` - TypeScript interfaces and types
- `utils/` - Helper functions (time, validation, etc.)

### `/functions/src/`
Cloud Functions for server-side logic:
- Reaction notifications (FCM)
- ReactionCount updates
- Geocoding proxy (Mapbox API)
- CityStats updates

### `/__tests__/`
Validation tests for implementation tasks. Tests are written first (TDD), then implementation follows.

### `/.kiro/`
Specification-driven development artifacts:
- `steering/` - Project-wide rules and context
- `specs/` - Individual feature specifications with requirements, design, and tasks
