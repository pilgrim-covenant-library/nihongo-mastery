# Nihongo Mastery

A comprehensive Japanese language learning web app for JLPT N5 to N1, featuring spaced repetition, per-word romaji, and unique Koine Greek grammar insights.

## Features

- **Full JLPT Curriculum**: Structured lessons from N5 (beginner) to N1 (advanced)
- **Smart SRS Reviews**: FSRS algorithm for optimal memory retention
- **Per-Word Romaji**: Every Japanese word displays inline romaji (non-negotiable!)
- **Greek Lens**: Koine Greek grammar mappings for deeper understanding
- **Text-to-Speech**: Japanese audio playback via Web Speech API
- **Progress Tracking**: Firebase-backed persistent progress across devices
- **Dark Mode**: Light/dark/system theme support

## Tech Stack

- **Framework**: Next.js 15 (App Router) + TypeScript
- **Styling**: TailwindCSS v4 + shadcn/ui components
- **State**: Zustand (local) + Firebase Firestore (persistent)
- **Auth**: Firebase Authentication (Google + Email)
- **SRS**: Custom FSRS implementation

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Firebase project with Firestore and Authentication enabled

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd nihongo-mastery
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Add your Firebase credentials to `.env.local`:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
   NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Firebase Setup

### Firestore Security Rules

Deploy these rules to your Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      // SRS cards subcollection
      match /cards/{cardId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }

      // Mistakes log subcollection
      match /mistakes/{mistakeId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }

      // Daily stats subcollection
      match /dailyStats/{date} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

### Authentication Setup

1. Go to Firebase Console > Authentication > Sign-in method
2. Enable **Google** provider
3. Enable **Email/Password** provider
4. Add your domain to authorized domains

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect to Vercel at [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page with auth
│   ├── dashboard/         # Main dashboard
│   ├── learn/             # Module and lesson pages
│   ├── review/            # SRS review session
│   ├── practice/          # Quiz and exercises
│   ├── onboarding/        # New user setup
│   └── settings/          # User preferences
├── components/
│   ├── common/            # ChunkDisplay, SentenceCard, etc.
│   ├── layout/            # AppShell, Header, Sidebar
│   ├── providers/         # React context providers
│   └── ui/                # shadcn/ui components
├── content/
│   ├── kana/              # Hiragana/Katakana data
│   └── n5/                # N5 curriculum content
├── lib/
│   ├── firebase/          # Firebase config and services
│   ├── fsrs/              # FSRS spaced repetition algorithm
│   ├── stores/            # Zustand state stores
│   └── tts.ts             # Text-to-speech service
└── types/                 # TypeScript type definitions
```

## Key Concepts

### JapaneseChunk

All Japanese text is stored as "chunks" with required romaji:

```typescript
interface JapaneseChunk {
  jp: string;       // Japanese text
  romaji: string;   // Required romanization
  furigana?: string; // Reading for kanji
  gloss?: string;   // English meaning
  pos?: string;     // Part of speech
}
```

### FSRS Algorithm

The app uses Free Spaced Repetition Scheduler (FSRS) for optimal review timing:

- More accurate than SM-2 for long-term retention
- Tracks stability (memory strength) and difficulty per card
- Leech detection at 8 lapses threshold
- Personalized parameters per user

### Greek Lens

For users with Koine Greek background, grammar points include mappings to Greek concepts:

- Particles mapped to Greek cases (は → nominative/topic, を → accusative)
- Verb aspects compared to Greek verbal system
- Word order patterns related to Greek syntax

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run build` to verify
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

---

Built with love for Japanese learners
