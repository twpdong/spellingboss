# SpellingBoss — Development Roadmap

## Phase A: Championship Trainer [PRIORITY — SHIP TODAY]

### A1. Project Setup (~10 min)
- [ ] Initialize Vite + React + TypeScript project
- [ ] Configure Tailwind CSS
- [ ] Set up project structure per CLAUDE.md
- [ ] Create base layout with navigation

### A2. Core Components (~20 min)
- [ ] Dashboard.tsx — Home screen with mode selection
- [ ] ChampionshipHub.tsx — Phase selector
- [ ] Timer.tsx — Reusable countdown component
- [ ] AudioButton.tsx — Web Speech API wrapper
- [ ] ResultsSummary.tsx — End-of-session results display

### A3. Phase 1: Multiple Mind Benders (~15 min)
- [ ] Phase1Dictation.tsx
  - Audio reads word twice + sentence twice
  - Text input appears after audio
  - 20-second timer per word
  - Score tracking (correct/total)
  - Results after 10-15 words

### A4. Phase 2: Write it Right / Sudden Death (~15 min)
- [ ] Phase2SuddenDeath.tsx
  - Audio reads word twice (no sentence)
  - 20-second timer
  - Wrong = immediate elimination
  - Survival count tracking
  - High score in localStorage

### A5. Phase 3: Last Minute / Speed Spell (~15 min)
- [ ] Phase3SpeedSpell.tsx
  - Shows definition + part of speech
  - 60-second global timer
  - Type & Enter for each word
  - Skip button
  - Final score: words correct in 60 seconds

### A6. Word Bank Integration (~15 min)
- [ ] Load championshipWords.ts data
- [ ] Shuffle and serve words per phase
- [ ] Difficulty progression within phases

### A7. Polish & Testing (~15 min)
- [ ] Mobile responsiveness (test 375px)
- [ ] Audio quality check
- [ ] Timer accuracy
- [ ] Edge cases (empty input, fast submit, etc.)
- [ ] Deploy to Netlify/Vercel

---

## Phase B: Preliminary Drill [NEXT SESSION]

### B1. Question Type Components
- [ ] SpellingQuestion.tsx — Choose correctly spelled word
- [ ] AntonymSynonymQuestion.tsx
- [ ] JumbledLettersQuestion.tsx
- [ ] PictureSpellingQuestion.tsx — Emoji + description
- [ ] MissingLettersQuestion.tsx
- [ ] ExtraLettersQuestion.tsx
- [ ] SentenceSpellingErrorQuestion.tsx
- [ ] MisspelledWordsQuestion.tsx
- [ ] CompoundWordsQuestion.tsx
- [ ] SentenceIdentificationQuestion.tsx
- [ ] CountIncorrectWordsQuestion.tsx
- [ ] WordDefinitionMatchingQuestion.tsx

### B2. Preliminary Hub
- [ ] PreliminaryHub.tsx — Category selector with counts
- [ ] DrillMode.tsx — Practice by category
- [ ] MockTest.tsx — Full 80-question test with timer

### B3. Question Data
- [ ] preliminaryQuestions.ts — 80+ questions per category
- [ ] Question generation from word bank (auto-generate misspellings)

---

## Phase C: Review & Progress System

### C1. Progress Tracking
- [ ] localStorage persistence
- [ ] Accuracy by category
- [ ] Improvement trend over sessions
- [ ] Weak areas identification

### C2. Word Review
- [ ] WordBank.tsx — Browse all words with filters
- [ ] MistakeReview.tsx — Review incorrect answers
- [ ] Etymology explorer (using Dictionary of Word Roots data)

---

## Phase D: Seedlings-LMS Integration [FUTURE]

### D1. Component Extraction
- [ ] Create NPM package or module export
- [ ] Clean prop interfaces for embedding
- [ ] Theme customization support

### D2. Multi-Level Support
- [ ] Level 1-4 word banks
- [ ] Adaptive difficulty

### D3. Phonics Integration
- [ ] Phonics rules database
- [ ] Sound-to-spelling pattern drills
- [ ] Audio recording for pronunciation practice
