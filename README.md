# Smart Baby Cry Assistant 👶

A web application that helps parents in Rwanda understand why their baby is crying by analyzing cry audio and providing advice in English and Kinyarwanda.

## Features

- 🎤 Record baby cry audio (5-10 seconds)
- 🔍 AI-powered cry classification (Hunger, Pain, Discomfort, Sleepy)
- 💬 Culturally relevant advice using Gemini AI
- 🌍 Bilingual support (English & Kinyarwanda)
- 📱 Mobile-first, low-bandwidth friendly design
- 📊 History tracking with Firestore

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes + Firebase Cloud Functions
- **Database**: Firestore
- **Storage**: Firebase Storage
- **AI**: Google Gemini API

## Setup Instructions

### 1. Prerequisites

- Node.js 18+
- npm
- Firebase CLI (`npm install -g firebase-tools`)
- Google Cloud account with Gemini API access

### 2. Clone and Install

```bash
cd smart-baby-cry-assistant
npm install
```

### 3. Firebase Setup

1. Create a new Firebase project at https://console.firebase.google.com
2. Enable Firestore Database
3. Enable Storage
4. Get your Firebase config from Project Settings > General > Your apps

### 4. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `GEMINI_API_KEY` - Get from https://makersuite.google.com/app/apikey

### 5. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

### 6. Deploy to Firebase

```bash
# Login to Firebase
firebase login

# Initialize Firebase (select your project)
firebase init

# Build Next.js
npm run build

# Deploy
firebase deploy
```

### 7. Deploy Functions (Optional)

```bash
cd functions
npm install
npm run build

# Set Gemini API key
firebase functions:config:set gemini.api_key="YOUR_API_KEY"

# Deploy functions
firebase deploy --only functions
```

## Deployment to Vercel

```bash
npm install -g vercel
vercel
```

Add environment variables in Vercel dashboard.

## API Endpoints

### POST /api/analyze

Analyzes baby cry audio and returns classification + advice.

**Request**: FormData with `audio` file

**Response**:
```json
{
  "cryType": "Hunger",
  "confidence": 85,
  "adviceEnglish": "Your baby may be hungry...",
  "adviceKinyarwanda": "Umwana wawe ashobora kuba afite inzara..."
}
```

## Hackathon Notes

- Classification is simulated (random) for demo purposes
- Real ML model can be integrated via Vertex AI
- Gemini API provides dynamic advice; falls back to defaults if unavailable

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/analyze/    # API route
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx        # Main page
│   ├── components/         # React components
│   ├── hooks/              # Custom hooks
│   └── lib/                # Utilities
├── functions/              # Firebase Cloud Functions
├── public/                 # Static assets
└── firebase.json           # Firebase config
```

## Localization

UI translations in `src/lib/translations.ts`:
- "Record" → "Fata amajwi"
- "Result" → "Ibisubizo"
- "History" → "Amateka"

## License

MIT
