# Word Bank Curation Guide

## How to Add New Words

### Data Structure
Each word in `src/data/championshipWords.ts` follows this interface:

```typescript
interface ChampionshipWord {
  id: string;                    // Format: 'p1-XXX' for phase 1 words
  word: string;                  // Correct spelling (lowercase)
  level: 'B1' | 'B2' | 'C1';   // CEFR level
  partOfSpeech: string;         // noun, verb, adjective, adverb
  definition: string;           // Clear, student-friendly English definition
  exampleSentence: string;      // Natural sentence using the word (for Phase 1 dictation)
  etymology?: string;           // Root word origin
  spellingTip?: string;         // Why it's tricky + how to remember
  commonMisspellings: string[]; // 3-4 wrong versions (for generating MCQ options)
  difficulty: 1 | 2 | 3;       // 1=moderate, 2=hard, 3=championship-level
  trapType: string;             // Categorize the spelling trap
}
```

### Trap Type Categories
Use these standardized categories:
- `double-letters` — Words with double consonants (committee, accommodation)
- `silent-letters` — Silent letters (psychology, receipt, knight)
- `ence-ance` — Suffix confusion: -ence vs -ance (independence, maintenance)
- `ible-able` — Suffix confusion: -ible vs -able (responsible, comfortable)
- `tion-sion` — Suffix confusion: -tion vs -sion (competition, permission)
- `ie-ei` — I before E pattern (receive, believe, achieve)
- `loanword` — Words borrowed from French/Greek/Latin with irregular spelling
- `prefix` — Prefix joining issues (unnecessary, disappear, misspell)
- `compound` — Compound words (straightforward, nevertheless)
- `compound-derived` — Words derived from compound roots (extraordinary)
- `vowel-pattern` — Tricky vowel sequences (environment, government)

### Difficulty Levels
- **1 (Moderate):** B2 words commonly known but often misspelled. Expected in Phase 1.
- **2 (Hard):** B2-C1 words with multiple spelling traps. Phase 1-2 candidates.
- **3 (Championship):** C1 words with unusual origins or complex patterns. Phase 2-3 candidates.

### Word Selection Criteria for TSB Level 4
Based on analysis of TSB 2023 Level 4 exam:
1. Words should be within **B2-C1 CEFR range**
2. Prioritize words that appear in **academic and everyday contexts**
3. Include words from the TSB 2023 exam patterns
4. Focus on words that have **clear spelling traps** (not just hard words)
5. Ensure **example sentences are natural** and provide context clues

### Quality Checklist for New Words
- [ ] Definition is clear and student-friendly (avoid circular definitions)
- [ ] Example sentence uses the word naturally (not forced)
- [ ] Common misspellings are realistic (not random letter swaps)
- [ ] Spelling tip is memorable and actionable
- [ ] Etymology is accurate (verify if unsure)
- [ ] Difficulty rating matches the word's actual challenge level
