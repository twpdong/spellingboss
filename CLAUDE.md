# CLAUDE.md — SpellingBoss: TSB National Spelling Bee Trainer

## Project Identity

**SpellingBoss** is an interactive web-based training application for Thai students preparing for the **Thailand Spelling Bee (TSB) / National Spelling Bee (NSB) 2025** competition. It serves as both an immediate competition prep tool and a long-term module for integration into **Seedlings-LMS** (an EdTech platform).

---

## Context & Competition Rules

### Competition: NSB 2025 — National Championship Round
- **Date:** Sunday, 19 April 2026 (อาทิตย์ 19 เมษายน 2569)
- **Venue:** Thammasat University, Rangsit Campus
- **Target Level:** Level 4 (ม.1–ม.3 / Grades 7–9)
- **Student Profile:** ESL learner, CEFR B2 (upper range)
- **Organized by:** NETO (National Educational Testing Office) under MOU with LITU (Thammasat University)

### Competition Format — 3 Phases

#### Phase 1: Multiple Mind Benders (คัดจาก ~500 → Top 60%)
- Judge reads each word **twice** + a sentence containing the word **twice**
- Student writes correct spelling on paper
- **10–15 words**, 1 point each
- **20 seconds per word** (timer starts after judge finishes reading)
- Must write in **clear block letters**
- Top ~60% advance to Phase 2

#### Phase 2: Write it Right (คัดจาก ~300 → 5 คน)
- Judge reads each word **twice only** (NO sentence provided)
- Student writes correct spelling within **20 seconds**
- **Immediate elimination** if misspelled — judges walk around checking
- Reduced to **5 finalists**

#### Phase 3: Last Minute (5 คน → Champion)
- Oral spelling round — spell words aloud
- **60 seconds** per contestant
- Must spell as many words correctly and quickly as possible
- Can say "pass" or "skip" if stuck
- **Most correct words wins the championship**

### Preliminary Round Format (80 Multiple-Choice Questions, 90 minutes)
Used in regional qualifying rounds. 12 question categories:

| Category | Count | Description |
|----------|-------|-------------|
| Spelling (สะกดคำ) | 6 | Select correctly spelled word from options |
| Antonyms/Synonyms | 4 | Match opposite/similar meanings |
| Jumbled Letters | 4 | Unscramble letters to form correct word |
| Picture Spelling | 4 | Identify correct spelling from image |
| Missing Letters | 4 | Fill in missing letters in a word |
| Extra Letters | 4 | Find the extra/wrong letter in a word |
| Sentence Spelling Errors | 6 | Find misspelled word in a sentence |
| Misspelled Words | 12 | Identify misspelled word from a list |
| Compound Words | 4 | Select correctly spelled compound word |
| Sentence Identification | 9 | Choose sentence with misspelled word |
| Count Incorrect Words | 18 | Count misspelled words in a list |
| Word Definition Matching | 5 | Match definition to correctly spelled word |

---

## Tech Stack

- **Framework:** React 18+ with Vite
- **Styling:** Tailwind CSS 3.x
- **Language:** TypeScript (preferred) or JavaScript
- **Audio:** Web Speech API (SpeechSynthesis) for word pronunciation
- **State:** React useState/useReducer (no external state library needed)
- **Storage:** localStorage for progress persistence
- **Deployment:** Static site — Netlify or Vercel
- **Future Integration:** Seedlings-LMS (modular component architecture)

---

## Project Structure

```
spellingboss/
├── CLAUDE.md                    # This file — project context & instructions
├── README.md                    # Project documentation
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx                 # Entry point
│   ├── App.tsx                  # Root component with routing
│   ├── components/
│   │   ├── Dashboard.tsx        # Home screen with mode selection
│   │   ├── championship/
│   │   │   ├── ChampionshipHub.tsx      # Championship mode selector
│   │   │   ├── Phase1Dictation.tsx      # Audio dictation + typing
│   │   │   ├── Phase2SuddenDeath.tsx    # Single-mistake elimination
│   │   │   └── Phase3SpeedSpell.tsx     # 60-second speed round
│   │   ├── preliminary/
│   │   │   ├── PreliminaryHub.tsx       # Category selector
│   │   │   ├── DrillMode.tsx            # Practice by category
│   │   │   ├── MockTest.tsx             # Full 80-question mock test
│   │   │   └── QuestionRenderer.tsx     # Renders different question types
│   │   ├── shared/
│   │   │   ├── Timer.tsx                # Countdown timer component
│   │   │   ├── ProgressBar.tsx          # Visual progress indicator
│   │   │   ├── ResultsSummary.tsx       # End-of-session results
│   │   │   ├── WordCard.tsx             # Word display with etymology
│   │   │   └── AudioButton.tsx          # Text-to-speech trigger
│   │   └── review/
│   │       ├── WordBank.tsx             # Browse all words
│   │       └── MistakeReview.tsx        # Review incorrect answers
│   ├── data/
│   │   ├── wordBank.ts                  # Master word list with metadata
│   │   ├── championshipWords.ts         # Words for championship phases
│   │   ├── preliminaryQuestions.ts      # Questions for 12 categories
│   │   └── rootWords.ts                 # Etymology reference data
│   ├── hooks/
│   │   ├── useTimer.ts                  # Timer logic
│   │   ├── useSpeech.ts                 # Web Speech API wrapper
│   │   ├── useProgress.ts              # Progress tracking with localStorage
│   │   └── useShuffledQuestions.ts       # Randomize question order
│   ├── utils/
│   │   ├── scoring.ts                   # Score calculation logic
│   │   ├── wordAnalysis.ts              # Analyze spelling patterns
│   │   └── speechConfig.ts              # TTS voice & rate settings
│   └── styles/
│       └── globals.css                  # Tailwind base + custom styles
└── docs/
    ├── ROADMAP.md                       # Development phases
    ├── COMPETITION-RULES.md             # Full competition regulations
    └── WORD-BANK-GUIDE.md               # How to add/curate words
```

---

## Development Phases

### Phase A: Championship Trainer [PRIORITY — SHIP TODAY]
Build the 3 championship phases as functional, mobile-first components.

**Phase1Dictation.tsx**
- Uses Web Speech API to pronounce the word (twice) and a sample sentence (twice)
- Shows a text input field after audio completes
- 20-second countdown timer per word
- Checks answer (case-insensitive, trimmed)
- Tracks score: correct/total
- Shows results after 10-15 words

**Phase2SuddenDeath.tsx**
- Pronounces word twice only (no sentence)
- 20-second timer per word
- If answer is wrong → immediate "ELIMINATED" screen with stats
- Tracks how many words survived before elimination
- High score persistence in localStorage

**Phase3SpeedSpell.tsx**
- Shows word definition + part of speech on screen
- 60-second global countdown
- Student types spelling as fast as possible, presses Enter
- If correct → next word immediately, score +1
- If wrong → word is skipped (no penalty, just no point)
- Can click "Skip" button
- Final score: total correct in 60 seconds

### Phase B: Preliminary Drill [NEXT ITERATION]
12 question categories matching TSB format exactly.

### Phase C: Seedlings-LMS Integration [FUTURE]
Extract components into a reusable module.

---

## Word Bank Design

### Data Structure (TypeScript)

```typescript
interface Word {
  id: string;
  word: string;                    // Correct spelling
  level: 'B1' | 'B2' | 'C1';     // CEFR level
  partOfSpeech: string;           // noun, verb, adj, adv
  definition: string;             // English definition
  exampleSentence: string;        // Used in Phase 1 dictation
  etymology?: string;             // Root word origin (Latin/Greek/French)
  spellingTip?: string;           // Why it's tricky
  commonMisspellings: string[];   // Wrong versions for generating options
  category?: string;              // Topic category
  difficulty: 1 | 2 | 3;         // 1=moderate, 2=hard, 3=championship-level
}
```

### Word Selection Criteria
- Focus on **B2–C1 vocabulary** commonly tested in TSB Level 4
- Prioritize words with **spelling traps**: double letters, silent letters, -ence/-ance confusion, -ible/-able, irregular patterns
- Include **compound words** for that category
- Include words with **Greek/Latin roots** (from Dictionary of Word Roots reference)
- Match the difficulty level seen in TSB 2023 Level 4 exam paper

### Key Spelling Trap Patterns to Cover
1. **Double letters:** embarrassment, accommodation, committee, occurrence
2. **Silent letters:** psychology, knight, pneumonia, receipt
3. **-ence vs -ance:** independence, maintenance, perseverance, surveillance
4. **-ible vs -able:** responsible, comfortable, accessible, incredible
5. **-tion vs -sion:** permission, extension, education, competition
6. **ie vs ei:** receive, believe, achieve, perceive
7. **Irregular endings:** guarantee, technique, catalogue, colleague
8. **Loanwords:** entrepreneur, restaurant, surveillance, chauffeur
9. **Prefix confusion:** unnecessary, disappear, misspell, irresponsible
10. **Compound words:** straightforward, nevertheless, extraordinary, wheelchair

---

## UI/UX Design Guidelines

### Aesthetic Direction: "Neon Study Lab"
- **Theme:** Dark mode primary with vibrant accent colors
- **Vibe:** Gamified, energetic, feels like a competitive game — NOT a boring test
- **Typography:** Monospace for spelling answers (mimics writing on paper), clean sans-serif for UI
- **Colors:**
  - Background: Dark slate (#0f172a to #1e293b)
  - Primary accent: Electric blue (#3b82f6)
  - Success: Emerald (#10b981)
  - Error/Danger: Rose (#f43f5e)
  - Warning/Timer: Amber (#f59e0b)
  - Text: White/Light gray
- **Animations:** Timer pulse when < 5 seconds, shake on wrong answer, celebration on completion
- **Mobile-first:** Must work perfectly on phone screens (student uses during travel)
- **Offline-capable:** All data is embedded, no API calls needed for core functionality

### Key UX Principles
1. **Zero friction start:** Open → tap mode → start drilling. No login, no setup.
2. **Instant feedback:** Right/wrong shown immediately with correct answer
3. **Progress persistence:** localStorage saves progress across sessions
4. **Audio quality:** Use English (US) voice, moderate speed for clarity
5. **Accessibility:** Large touch targets, high contrast, clear visual hierarchy

---

## Audio Configuration (Web Speech API)

```typescript
// Speech synthesis configuration for word pronunciation
const speechConfig = {
  lang: 'en-US',          // American English pronunciation
  rate: 0.85,             // Slightly slower for clarity
  pitch: 1.0,
  volume: 1.0,
  // Preferred voices (in order): Google US English, Microsoft Zira, default
};

// Phase 1 flow: word (2x) → pause → sentence (2x)
// Phase 2 flow: word (2x) only
// Between repetitions: 500ms pause
// Between word and sentence: 1000ms pause
```

---

## Coding Standards

- Use **functional components** with hooks
- **TypeScript** for type safety
- **Tailwind CSS** for styling — no inline styles, no CSS modules
- Component files should be **self-contained** with clear props interfaces
- **No external API calls** — all data is embedded in the app
- Use **localStorage** for persistence, with JSON serialization
- All text visible to students should be in **English** (this is an English competition)
- UI labels and navigation can be **bilingual** (Thai + English) for teacher usability
- **Mobile-first** responsive design — test at 375px width minimum

---

## Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Important Notes

1. **Time is critical** — The competition is on Sunday 19 April 2026. Prioritize Championship Trainer over everything else.
2. **Web Speech API compatibility** — Works in Chrome, Edge, Safari. Firefox support is limited. Advise student to use Chrome.
3. **Word bank is the core asset** — The quality of curated words directly impacts training effectiveness. Focus on words that match TSB difficulty level.
4. **This is v1.0** — Don't over-engineer. Ship fast, iterate later. The goal is a working trainer, not a perfect app.
5. **Future: Seedlings-LMS** — Keep components modular so they can be extracted into the LMS later. Use clean prop interfaces.
