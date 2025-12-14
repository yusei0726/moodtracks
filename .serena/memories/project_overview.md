# MoodTracks MVP - Project Overview

## Purpose
MoodTracks is a **mood board-based urban platform** that visualizes the "atmosphere" and "mood" of cities through user-generated photos and videos.

### Core Value Proposition
- Real-time "city mood board" created from user photos
- City-centric (not people-centric) social platform
- Users become "co-editors" of the city's cultural atmosphere
- Time-based categorization (morning/noon/night)
- No comments or likes - focus on atmosphere and aesthetics
- Future-proof cultural archive of cities

### Product Principles
1. City is the main character, people are secondary
2. Aesthetic and quiet UI (Pinterest × Maps × Moodboard)
3. Prioritize emotion, atmosphere, and mood
4. Users are "cultural co-editors"
5. LLM features deferred to post-MVP

## Tech Stack

### Mobile App
- **Framework**: React Native 0.73.0
- **Language**: TypeScript 5.3+
- **Navigation**: React Navigation 6.x
- **State Management**: React Context (planned)

### Backend
- **Platform**: Firebase (asia-northeast1 region)
- **Auth**: Firebase Authentication (Google OAuth, Apple Sign-In)
- **Database**: Cloud Firestore
- **Storage**: Firebase Storage
- **Functions**: Cloud Functions for Firebase (Node.js 18+)
- **Messaging**: Firebase Cloud Messaging (FCM)

### Services
- **Maps**: Mapbox GL Native
- **Geocoding**: Mapbox Geocoding API (via Cloud Functions)

### Development
- **Architecture**: Monorepo (npm workspaces)
- **Testing**: Jest
- **Linting**: ESLint (@react-native config)
- **Formatting**: Prettier
- **Containerization**: Docker Compose (Firebase Emulator)
- **Specification**: Kiro-style Spec-Driven Development

## Development Methodology
- **AI-DLC (AI Development Life Cycle)** with Kiro-style Spec-Driven Development
- Phase-based approval workflow: Requirements → Design → Tasks → Implementation
- Steering documents in `.kiro/steering/`
- Specifications in `.kiro/specs/`
- Test-Driven Development (TDD) approach
