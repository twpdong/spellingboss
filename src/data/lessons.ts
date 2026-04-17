// src/data/lessons.ts
// =============================================================================
// SpellingBoss — Learning Module
// 12-session curriculum covering phonics, rules, roots, and exam strategy
// =============================================================================

export interface Rule {
  rule: string;
  example: string;
  note?: string;
}

export interface Exception {
  note: string;
  words: string[];
}

export interface Section {
  heading: string;
  body: string;
  rules?: Rule[];
  exceptions?: Exception[];
}

export interface WordExample {
  word: string;
  breakdown?: string;
  sentence: string;
  note?: string;
}

export interface Tip {
  title: string;
  body: string;
  mnemonic?: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  icon: string;
  duration: string;
  intro: string;
  sections: Section[];
  keyWords: WordExample[];
  tips: Tip[];
  pitfalls?: string[];
  examFocus?: string;
}

// ---------------------------------------------------------------------------

export const lessons: Lesson[] = [
  // =======================================================================
  // SESSION 1 — PHONICS FOUNDATIONS
  // =======================================================================
  {
    id: 'l01',
    number: 1,
    title: 'Phonics Foundations',
    subtitle: 'How English letters map to sounds',
    icon: '🔤',
    duration: '10 min',
    intro:
      'English has 26 letters but roughly 44 distinct sounds (phonemes). That mismatch is why spelling feels tricky. Understanding the sound-to-letter map makes every word easier to spell.',
    sections: [
      {
        heading: 'The core idea',
        body:
          'Some sounds use one letter (cat → /k/ /æ/ /t/), but many sounds use two or more letters working together. A pair of letters making one sound is called a digraph. Three letters = trigraph.',
        rules: [
          { rule: 'Consonant digraphs make ONE sound', example: 'sh (shop), ch (chair), th (this), ph (phone), wh (whale), ck (back)' },
          { rule: 'Vowel digraphs make ONE vowel sound', example: 'ai (rain), ea (team), oa (boat), ou (loud), ew (new)' },
          { rule: 'Trigraphs = three letters, one sound', example: 'tch (catch), dge (judge), igh (light)' },
        ],
      },
      {
        heading: 'Hard vs soft C and G',
        body: 'C and G have two pronunciations. The vowel that follows decides which.',
        rules: [
          { rule: 'C before A, O, U → hard /k/', example: 'cat, cot, cup' },
          { rule: 'C before E, I, Y → soft /s/', example: 'cent, city, cycle' },
          { rule: 'G before A, O, U → hard /g/', example: 'gap, got, gum' },
          { rule: 'G before E, I, Y → soft /j/ (usually)', example: 'gem, giant, gym' },
        ],
        exceptions: [
          { note: 'Hard G before E/I/Y (common exceptions)', words: ['get', 'give', 'girl', 'gift', 'begin', 'tiger'] },
        ],
      },
    ],
    keyWords: [
      { word: 'thought', breakdown: 'th + ough + t', sentence: 'I had a sudden thought.', note: '"ough" is famously tricky — here it sounds like /aw/' },
      { word: 'through', breakdown: 'th + r + ough', sentence: 'Walk through the door.', note: 'Same "ough" but sounds like /oo/' },
      { word: 'cough', breakdown: 'c + ough', sentence: 'He had a bad cough.', note: '"ough" as /off/' },
      { word: 'laugh', breakdown: 'l + augh', sentence: 'She began to laugh.', note: '"augh" as /af/' },
    ],
    tips: [
      {
        title: 'Say it slowly, stretch the sounds',
        body: 'Before writing, whisper the word and stretch each sound: "ac-com-mo-DA-tion". This surfaces double letters and silent letters you would otherwise miss.',
      },
      {
        title: 'Learn digraphs as units',
        body: 'Treat SH, CH, TH, PH as a single "letter" in your mind. You will stop dropping one of the pair.',
        mnemonic: 'SHip CHip THink PHone — four sound-pairs, four doorways.',
      },
    ],
    pitfalls: [
      'Writing "fone" instead of "phone" — PH is a Greek digraph making /f/',
      'Missing the H in words like "rhythm" or "character"',
    ],
    examFocus:
      'TSB frequently tests digraph awareness: asking which spelling of a /f/ sound is correct (f, ph, gh).',
  },

  // =======================================================================
  // SESSION 2 — VOWELS & SILENT E
  // =======================================================================
  {
    id: 'l02',
    number: 2,
    title: 'Vowels & the Silent E',
    subtitle: 'Short vs long vowels — the magic E rule',
    icon: '🪄',
    duration: '10 min',
    intro:
      'Every syllable needs a vowel. English vowels have two main flavors: short (hat, pet, sit, hot, but) and long (hate, complete, kite, note, cute). The Silent E at the end of a word is the secret lever that flips short to long.',
    sections: [
      {
        heading: 'The Silent E rule ("Magic E")',
        body:
          'When a word ends in Consonant + E, the E is silent — but it reaches back and makes the previous vowel say its long name.',
        rules: [
          { rule: 'hat → hate', example: 'short /a/ becomes long /ay/' },
          { rule: 'kit → kite', example: 'short /i/ becomes long /eye/' },
          { rule: 'not → note', example: 'short /o/ becomes long /oh/' },
          { rule: 'cut → cute', example: 'short /u/ becomes long /you/' },
        ],
      },
      {
        heading: 'Open vs closed syllables',
        body:
          'A syllable is "closed" when it ends in a consonant (the vowel stays short). It is "open" when it ends in a vowel (the vowel says its long name).',
        rules: [
          { rule: 'Closed: vowel is short', example: 'nap·kin, rab·bit, pic·nic' },
          { rule: 'Open: vowel is long', example: 'ba·by, ho·tel, mu·sic, pa·per' },
        ],
      },
      {
        heading: 'Dropping the E before a suffix',
        body: 'When adding a suffix that starts with a vowel, drop the silent E.',
        rules: [
          { rule: 'hope + ing → hoping', example: 'not "hopeing"' },
          { rule: 'make + er → maker', example: 'not "makeer"' },
          { rule: 'use + able → usable', example: 'not "useable" (preferred US form)' },
        ],
        exceptions: [
          { note: 'Keep the E before -ABLE/-OUS after soft C or G (to keep it soft)', words: ['noticeable', 'manageable', 'courageous', 'advantageous'] },
          { note: 'Keep the E before a consonant suffix', words: ['hopeful', 'useful', 'lately', 'lonely'] },
        ],
      },
    ],
    keyWords: [
      { word: 'complete', breakdown: 'com·plete', sentence: 'Please complete the form.' },
      { word: 'compete', breakdown: 'com·pete', sentence: 'They compete every year.' },
      { word: 'decide', breakdown: 'de·cide', sentence: 'You must decide soon.' },
      { word: 'noticeable', breakdown: 'no·tice·able', sentence: 'The change was noticeable.', note: 'Keeps E to keep C soft' },
      { word: 'writing', breakdown: 'writ·ing', sentence: 'She enjoys writing stories.', note: 'Drop E from "write"' },
    ],
    tips: [
      {
        title: 'Listen for the vowel name',
        body: 'If you hear the vowel say its letter name (A, E, I, O, U), an invisible E is often hiding at the end.',
        mnemonic: 'Magic E bosses the vowel to say its name.',
      },
      {
        title: 'C-soft / G-soft needs the E',
        body: 'Words like "courage" must keep the E when adding -ous → "courageous". Without E, the G would go hard.',
      },
    ],
    pitfalls: [
      '"definately" ← wrong. It is DEFINITE + LY → definitely',
      '"writeing" ← wrong. Drop the E before -ING → writing',
    ],
    examFocus: 'Expect "Extra Letters" questions targeting silent E misuse.',
  },

  // =======================================================================
  // SESSION 3 — CONSONANT DOUBLING
  // =======================================================================
  {
    id: 'l03',
    number: 3,
    title: 'Consonant Doubling',
    subtitle: 'When and why letters double up',
    icon: '🎯',
    duration: '12 min',
    intro:
      'Double consonants are the #1 spelling trap in English. Four clear rules cover almost every case: the FLOSS rule, the 1-1-1 doubling rule, the stress doubling rule, and prefix assimilation.',
    sections: [
      {
        heading: 'The FLOSS rule',
        body:
          'After a short vowel at the end of a ONE-syllable word, double the final F, L, S, or (sometimes) Z.',
        rules: [
          { rule: 'F doubles', example: 'off, stiff, stuff, cliff' },
          { rule: 'L doubles', example: 'fall, bell, hill, full' },
          { rule: 'S doubles', example: 'miss, pass, less, boss' },
          { rule: 'Z doubles', example: 'buzz, jazz, fizz, fuzz' },
        ],
        exceptions: [
          { note: 'Tiny words keep one letter', words: ['if', 'of', 'us', 'is', 'as', 'bus', 'gas', 'pal', 'gel'] },
        ],
      },
      {
        heading: 'The 1-1-1 doubling rule',
        body:
          'Double the final consonant when: 1 syllable + 1 short vowel + 1 final consonant, and the suffix starts with a vowel.',
        rules: [
          { rule: 'run + ing → running', example: 'short u, one final n → double it' },
          { rule: 'stop + ed → stopped', example: 'short o, one final p → double it' },
          { rule: 'big + er → bigger', example: 'short i, one final g → double it' },
        ],
        exceptions: [
          { note: 'Do NOT double if the word ends in two consonants', words: ['help + ing → helping', 'jump + ed → jumped'] },
          { note: 'Do NOT double if there are two vowels', words: ['rain + ing → raining', 'read + er → reader'] },
        ],
      },
      {
        heading: 'Stressed-syllable doubling (longer words)',
        body:
          'In multi-syllable words, double the final consonant only if the LAST syllable is stressed.',
        rules: [
          { rule: 'refer + ed → referred', example: 'stress on "-FER"' },
          { rule: 'begin + ing → beginning', example: 'stress on "-GIN"' },
          { rule: 'occur + ence → occurrence', example: 'stress on "-CUR"' },
        ],
        exceptions: [
          { note: 'No doubling when stress is elsewhere', words: ['open + ing → opening', 'visit + ed → visited', 'benefit + ed → benefited'] },
        ],
      },
      {
        heading: 'Prefix assimilation (the hidden doubler)',
        body:
          'Prefixes like IN-, COM-, AD-, SUB- often "assimilate" (change their last letter to match the first letter of the root). This creates double letters.',
        rules: [
          { rule: 'in + legal → illegal', example: 'in → il before L' },
          { rule: 'in + responsible → irresponsible', example: 'in → ir before R' },
          { rule: 'com + mit → commit', example: 'com stays before M' },
          { rule: 'ad + count → account', example: 'ad → ac before C' },
        ],
      },
    ],
    keyWords: [
      { word: 'occurred', breakdown: 'oc·curr·ed', sentence: 'The accident occurred last night.' },
      { word: 'beginning', breakdown: 'be·gin·ning', sentence: 'This is the beginning.' },
      { word: 'accommodation', breakdown: 'ac·com·mo·da·tion', sentence: 'Book accommodation early.', note: 'Double C AND double M' },
      { word: 'committee', breakdown: 'com·mit·tee', sentence: 'The committee voted yes.', note: 'mm, tt, ee — triple doubles!' },
      { word: 'embarrassment', breakdown: 'em·barr·ass·ment', sentence: 'She hid her embarrassment.', note: 'rr and ss' },
    ],
    tips: [
      {
        title: 'Short vowel = double. Long vowel = single.',
        body: 'Listen to the vowel. "hop-ing" (short o) → hopping. "hope-ing" (long o) → hoping.',
        mnemonic: 'Short sound, strong double.',
      },
      {
        title: 'When unsure: picture the prefix',
        body: 'For "irregular": remember IN + REGULAR. The N morphs into R → double R.',
      },
    ],
    pitfalls: [
      '"embarrasment" ← should be embarrassment (rr AND ss)',
      '"occurence" ← should be occurrence (rr)',
      '"begining" ← should be beginning (double n)',
    ],
    examFocus:
      'Doubling is the highest-weight category in TSB. Expect 3–5 questions to hinge on it.',
  },

  // =======================================================================
  // SESSION 4 — I BEFORE E
  // =======================================================================
  {
    id: 'l04',
    number: 4,
    title: 'I Before E, Except After C',
    subtitle: 'The most famous (and most broken) rule',
    icon: '✋',
    duration: '8 min',
    intro:
      'Every English speaker learns the rhyme: "I before E, except after C, or when sounding like A as in neighbor and weigh." The rule works, but only when you know its territory — and the exceptions are exam favorites.',
    sections: [
      {
        heading: 'The rule in three parts',
        body: 'Think of it as a stack of three filters, applied in order.',
        rules: [
          { rule: '1. Default: write IE', example: 'believe, friend, piece, field, achieve' },
          { rule: '2. After C: flip to EI', example: 'receive, ceiling, deceive, perceive, conceit' },
          { rule: '3. Sounds like "AY": write EI', example: 'neighbor, weigh, eight, vein, freight, reign' },
        ],
      },
      {
        heading: 'The famous exceptions',
        body:
          'A handful of words break the rule and appear often in exams. Memorize them as a set.',
        exceptions: [
          { note: 'EI not after C, but still EI', words: ['weird', 'seize', 'either', 'neither', 'protein', 'caffeine'] },
          { note: 'CIE — I after C when sounding "sh"', words: ['science', 'conscience', 'species', 'ancient', 'sufficient', 'efficient'] },
          { note: 'Proper names often break it', words: ['Keith', 'Leigh', 'Sheila'] },
        ],
      },
    ],
    keyWords: [
      { word: 'receive', breakdown: 're·ceive', sentence: 'I hope to receive good news.' },
      { word: 'believe', breakdown: 'be·lieve', sentence: 'I believe you.' },
      { word: 'weird', breakdown: 'weird', sentence: 'That was a weird dream.', note: 'Exception — memorize' },
      { word: 'science', breakdown: 'sci·ence', sentence: 'She loves science class.', note: 'CIE because it sounds "sh"' },
      { word: 'neighbor', breakdown: 'neigh·bor', sentence: 'My neighbor is kind.', note: 'Sounds "AY" → EI' },
    ],
    tips: [
      {
        title: 'The classic rhyme (expanded)',
        body:
          '"I before E, except after C — or when sounding like A, as in neighbor and weigh. And weird is weird."',
        mnemonic: '"I" · "E" · "C flips it" · "AY=EI" · "Weird is weird"',
      },
      {
        title: 'When the sound is "sh," flip the rule',
        body: 'In words like science, conscience, efficient, the CI sounds like "sh" → I comes before E.',
      },
    ],
    pitfalls: [
      '"recieve" ← very common error. After C → EI.',
      '"wierd" ← common error. Weird is an exception: EI.',
      '"freind" ← I before E (no C, not "AY").',
    ],
    examFocus: 'Expect at least one direct IE/EI question per test.',
  },

  // =======================================================================
  // SESSION 5 — SILENT LETTERS
  // =======================================================================
  {
    id: 'l05',
    number: 5,
    title: 'Silent Letters',
    subtitle: 'Ghost letters that refuse to speak',
    icon: '🤫',
    duration: '10 min',
    intro:
      'Many English words contain letters you do not hear. They are often relics of older pronunciations or foreign origins. Learning them by letter-family is the fastest path.',
    sections: [
      {
        heading: 'Silent letters by family',
        body: 'Each silent letter tends to appear in a predictable position.',
        rules: [
          { rule: 'Silent K — before N at the start', example: 'knee, knight, knife, knock, know, knit' },
          { rule: 'Silent W — before R at the start', example: 'write, wrap, wrist, wrong, wrestle, wreck' },
          { rule: 'Silent B — after M, or before T', example: 'lamb, thumb, comb, doubt, subtle, debt' },
          { rule: 'Silent L — before D, F, K, M', example: 'could, half, talk, salmon, calm, walk' },
          { rule: 'Silent T — in -STEN, -FTEN', example: 'listen, fasten, often, castle, whistle' },
          { rule: 'Silent P — before N or S (Greek)', example: 'pneumonia, psychology, psalm, receipt' },
          { rule: 'Silent H — after W, or in "hour" group', example: 'what, when, where, hour, honest, heir, rhyme' },
          { rule: 'Silent N — after M at the end', example: 'autumn, column, hymn, solemn, condemn' },
          { rule: 'Silent GH — in -IGH, -OUGH, -AUGH', example: 'light, night, though, through, caught, eight' },
          { rule: 'Silent S — in "isle" family', example: 'island, aisle, isle, debris' },
        ],
      },
      {
        heading: 'Why the ghosts exist',
        body:
          'Silent letters are historical fossils. "Knight" was once pronounced "k-nicht" like in German. "Debt" was spelled "dette" but scholars added the B to match the Latin "debitum". Once you know the origin, the spelling feels logical.',
      },
    ],
    keyWords: [
      { word: 'pneumonia', breakdown: 'p·neu·mo·nia', sentence: 'He recovered from pneumonia.', note: 'Silent P — Greek origin' },
      { word: 'knight', breakdown: 'k·night', sentence: 'A brave knight defended the castle.', note: 'Silent K + silent GH' },
      { word: 'rhythm', breakdown: 'rhy·thm', sentence: 'The drummer found his rhythm.', note: 'Silent H, no vowel middle' },
      { word: 'doubt', breakdown: 'dou·bt', sentence: 'I have no doubt.', note: 'Silent B' },
      { word: 'autumn', breakdown: 'au·tumn', sentence: 'Leaves fall in autumn.', note: 'Silent N' },
      { word: 'island', breakdown: 'is·land', sentence: 'Phuket is a beautiful island.', note: 'Silent S' },
    ],
    tips: [
      {
        title: 'Group by ghost',
        body: 'Study silent letters in letter-families (all silent-K words together). Pattern recognition is faster than memorizing one word at a time.',
      },
      {
        title: 'Over-pronounce when learning',
        body: 'When practicing, over-pronounce the silent letter: "k-night, k-nife, k-not". Your brain builds a stronger memory trace.',
        mnemonic: '"Say the ghost to see the ghost."',
      },
    ],
    pitfalls: [
      '"rythm" ← silent H is required → rhythm',
      '"iland" ← silent S is required → island',
      '"Wensday" ← silent D is required → Wednesday',
    ],
    examFocus:
      'Silent letters are tested in "Missing Letters" and "Extra Letters" categories — always a big section.',
  },

  // =======================================================================
  // SESSION 6 — -TION vs -SION
  // =======================================================================
  {
    id: 'l06',
    number: 6,
    title: 'The -tion / -sion Family',
    subtitle: 'When to use which ending',
    icon: '🔚',
    duration: '10 min',
    intro:
      'Both endings sound nearly the same ("shun"), but they follow different letters. Four simple rules will cover 95% of cases.',
    sections: [
      {
        heading: 'The four rules',
        body: 'Look at the letter BEFORE the ending.',
        rules: [
          { rule: 'After most letters → -TION', example: 'action, competition, education, creation, definition' },
          { rule: 'After L, N, R → -SION (sounds "shun")', example: 'expulsion, expansion, version, tension' },
          { rule: 'After S → -SION (sounds "zhun")', example: 'discussion, session, admission, permission' },
          { rule: 'After a vowel, often -SION (sounds "zhun")', example: 'decision, explosion, revision, conclusion, fusion' },
        ],
      },
      {
        heading: 'Also watch for -CIAN and -CIOUS',
        body: 'These "shun/shus" endings pop up in professions and adjectives.',
        rules: [
          { rule: '-CIAN for people / professions', example: 'musician, magician, politician, physician, electrician' },
          { rule: '-CIOUS / -TIOUS adjectives', example: 'delicious, precious, ambitious, cautious, nutritious' },
        ],
      },
    ],
    keyWords: [
      { word: 'competition', breakdown: 'com·pe·ti·tion', sentence: 'The competition was fierce.' },
      { word: 'decision', breakdown: 'de·ci·sion', sentence: 'It was a tough decision.', note: 'After vowel → sion' },
      { word: 'permission', breakdown: 'per·miss·ion', sentence: 'Ask for permission first.', note: 'After S → sion' },
      { word: 'musician', breakdown: 'mu·si·cian', sentence: 'She is a talented musician.', note: 'Profession → cian' },
      { word: 'ambitious', breakdown: 'am·bi·tious', sentence: 'He is an ambitious student.', note: '-tious adjective' },
    ],
    tips: [
      {
        title: 'Say it in your head: "shun" or "zhun"?',
        body: '"Shun" sound usually = -TION. "Zhun" sound (vision, decision) almost always = -SION.',
      },
      {
        title: 'Trace the verb form',
        body: 'permit → permission, admit → admission, decide → decision. The T/D/S in the verb often predicts the ending.',
      },
    ],
    pitfalls: [
      '"competion" ← missing TI → competition',
      '"descision" ← wrong extra S → decision',
      '"musision" ← should be musician (profession rule)',
    ],
    examFocus:
      'Very common in "Misspelled Words" and "Spelling" categories. Expect 2–3 questions.',
  },

  // =======================================================================
  // SESSION 7 — -IBLE / -ABLE and -ENCE / -ANCE
  // =======================================================================
  {
    id: 'l07',
    number: 7,
    title: 'The Suffix Twins',
    subtitle: '-ible/-able and -ence/-ance',
    icon: '👯',
    duration: '12 min',
    intro:
      'Four suffixes that sound identical but spell differently. Native speakers guess; smart spellers use these four clues.',
    sections: [
      {
        heading: '-ABLE vs -IBLE',
        body:
          'This pair is about word history: -ABLE attaches to complete English words; -IBLE attaches to Latin roots.',
        rules: [
          { rule: 'Use -ABLE after a complete word', example: 'comfort → comfortable, depend → dependable, break → breakable' },
          { rule: 'Use -ABLE after hard C or hard G', example: 'applicable, navigable, despicable' },
          { rule: 'Use -IBLE after Latin roots (not full words)', example: 'visible (vis-), audible (aud-), terrible (terr-), horrible' },
          { rule: 'Use -IBLE after soft C or soft G, or after SS/NS/ST', example: 'forcible, legible, possible, responsible, digestible' },
        ],
        exceptions: [
          { note: 'Words to just memorize', words: ['accessible', 'compatible', 'eligible', 'flexible', 'gullible', 'plausible', 'sensible'] },
        ],
      },
      {
        heading: '-ENCE vs -ANCE (and -ENT vs -ANT)',
        body:
          'No hard rule — but patterns help. The noun form (-ence/-ance) matches its adjective form (-ent/-ant).',
        rules: [
          { rule: 'independent → independence', example: '-ent pairs with -ence' },
          { rule: 'important → importance', example: '-ant pairs with -ance' },
          { rule: '-ENCE after soft C or G (quence/gence)', example: 'sequence, intelligence, emergence' },
          { rule: '-ANCE often after hard C or G', example: 'significance, elegance, extravagance' },
        ],
        exceptions: [
          { note: 'Common -ANCE words', words: ['appearance', 'assistance', 'maintenance', 'perseverance', 'relevance', 'tolerance'] },
          { note: 'Common -ENCE words', words: ['confidence', 'conference', 'difference', 'excellence', 'experience', 'reference'] },
        ],
      },
    ],
    keyWords: [
      { word: 'responsible', breakdown: 're·spon·si·ble', sentence: 'Be responsible for your actions.', note: '-ible (Latin root)' },
      { word: 'comfortable', breakdown: 'com·fort·able', sentence: 'That chair is comfortable.', note: '-able (full word)' },
      { word: 'independence', breakdown: 'in·de·pen·dence', sentence: 'She values her independence.' },
      { word: 'perseverance', breakdown: 'per·se·ver·ance', sentence: 'Her perseverance paid off.' },
      { word: 'maintenance', breakdown: 'main·ten·ance', sentence: 'The car needs maintenance.' },
    ],
    tips: [
      {
        title: 'Remove the ending — does the word still stand?',
        body: '"Comfort" works alone → comfortABLE. "Vis-" does not → visIBLE.',
        mnemonic: 'Stands alone → -ABLE. Needs friends → -IBLE.',
      },
      {
        title: 'Pair the adjective and the noun',
        body: 'Find one member of the pair: "different" → "difference". You only have to remember one; the other follows.',
      },
    ],
    pitfalls: [
      '"responsable" ← Latin root → responsible',
      '"existance" ← should be existence',
      '"maintainance" ← should be maintenance (no I)',
    ],
    examFocus:
      'These suffixes fill the "Definition Matching" and "Misspelled Words" sections heavily.',
  },

  // =======================================================================
  // SESSION 8 — PREFIXES & ASSIMILATION
  // =======================================================================
  {
    id: 'l08',
    number: 8,
    title: 'Prefixes & Assimilation',
    subtitle: 'How prefixes morph and create double letters',
    icon: '➕',
    duration: '10 min',
    intro:
      'A prefix is a unit glued to the front of a word. English keeps the prefix intact — even when that creates awkward double letters. This is the secret behind many "impossible" spellings.',
    sections: [
      {
        heading: 'Common prefixes and meanings',
        body: 'Meaning first — spelling follows.',
        rules: [
          { rule: 'UN- = not / reverse', example: 'unhappy, undo, unknown' },
          { rule: 'DIS- = not / apart', example: 'disagree, disappear, dislike' },
          { rule: 'MIS- = wrongly', example: 'misspell, misunderstand, mistake' },
          { rule: 'RE- = again / back', example: 'return, redo, review' },
          { rule: 'PRE- = before', example: 'prepare, preview, predict' },
          { rule: 'SUB- = under / below', example: 'submarine, subway, subtotal' },
        ],
      },
      {
        heading: 'Assimilating prefixes (the doublers)',
        body:
          'Prefixes from Latin often change their final letter to match the first letter of the root. This creates the most famous spelling traps.',
        rules: [
          { rule: 'IN- → IM- before B, M, P', example: 'impossible, immature, imbalance' },
          { rule: 'IN- → IL- before L', example: 'illegal, illogical, illuminate' },
          { rule: 'IN- → IR- before R', example: 'irregular, irresponsible, irrational' },
          { rule: 'COM- → CON- before most; stays COM- before B, M, P', example: 'commit, communicate, compile' },
          { rule: 'AD- → AC/AF/AG/AL/AN/AP/AS/AT- matching the next letter', example: 'account, affect, aggression, allocate, announce, appear, assist, attract' },
          { rule: 'SUB- → SUC/SUF/SUG/SUM/SUP- matching', example: 'success, suffer, suggest, summon, support' },
          { rule: 'EX- → EF- before F', example: 'effect, effort, efficient' },
        ],
      },
      {
        heading: 'Why "MISSPELL" has two S',
        body:
          'MIS- (prefix "wrongly") + SPELL (root) = MISSPELL. Both S letters belong to different pieces of the word. This same logic creates: UN + NECESSARY → UNNECESSARY, DIS + SATISFY → DISSATISFY.',
      },
    ],
    keyWords: [
      { word: 'unnecessary', breakdown: 'un·nec·es·sary', sentence: 'Avoid unnecessary risks.', note: 'UN + NECESSARY → double N' },
      { word: 'misspell', breakdown: 'mis·spell', sentence: 'Do not misspell this word.', note: 'MIS + SPELL → double S' },
      { word: 'irresponsible', breakdown: 'ir·re·spon·si·ble', sentence: "That's irresponsible behavior.", note: 'IN → IR → double R' },
      { word: 'immature', breakdown: 'im·ma·ture', sentence: 'His reaction was immature.', note: 'IN → IM → double M' },
      { word: 'disappear', breakdown: 'dis·ap·pear', sentence: 'The clouds disappear in sunshine.', note: 'DIS + APPEAR → one S' },
    ],
    tips: [
      {
        title: 'Split before you spell',
        body:
          'Mentally split a hard word into prefix + root: DIS + APPEAR, UN + NECESSARY, IN + CORRECT. Double letters become obvious.',
        mnemonic: 'Split it, then spell it.',
      },
      {
        title: 'DIS- has ONE S; MIS- has ONE S',
        body:
          'The prefixes DIS and MIS each end in ONE S. A double S only appears when the root ALSO starts with S (disservice, misspell).',
      },
    ],
    pitfalls: [
      '"dissapear" ← DIS + APPEAR → disappear (only one S)',
      '"mispell" ← MIS + SPELL → misspell (needs both Ss)',
      '"iregular" ← IR- doubles → irregular',
    ],
    examFocus:
      'Prefix doubling appears constantly in "Misspelled Words" lists. Master this and you unlock 10+ tricky words.',
  },

  // =======================================================================
  // SESSION 9 — GREEK ROOTS
  // =======================================================================
  {
    id: 'l09',
    number: 9,
    title: 'Greek Roots',
    subtitle: 'Decoding science, medicine, and technology words',
    icon: '🏛️',
    duration: '12 min',
    intro:
      'Thousands of English words are built from Greek roots. Once you know a dozen of them, you can decode — and spell — words you have never seen before.',
    sections: [
      {
        heading: 'Power roots to memorize',
        body: 'Each root carries a meaning. Combine them like Lego.',
        rules: [
          { rule: 'AUTO = self', example: 'automatic, autobiography, autonomy' },
          { rule: 'BIO = life', example: 'biology, biography, biosphere' },
          { rule: 'GRAPH / GRAM = write / draw', example: 'photograph, grammar, telegram' },
          { rule: 'PHOTO = light', example: 'photograph, photon, photosynthesis' },
          { rule: 'TELE = far', example: 'telephone, television, telescope' },
          { rule: 'THERM = heat', example: 'thermometer, thermal, thermos' },
          { rule: 'CHRON = time', example: 'chronic, chronology, synchronize' },
          { rule: 'DEMO = people', example: 'democracy, demographic, epidemic' },
          { rule: 'GEO = earth', example: 'geography, geology, geometry' },
          { rule: 'HYDRO = water', example: 'hydrogen, hydraulic, dehydrate' },
          { rule: 'SCOPE = view / see', example: 'telescope, microscope, horoscope' },
          { rule: 'LOGY = study of', example: 'biology, psychology, technology' },
          { rule: 'PHOBIA = fear', example: 'claustrophobia, arachnophobia' },
          { rule: 'PSYCH = mind / soul', example: 'psychology, psychiatrist, psyche' },
          { rule: 'PHON = sound', example: 'telephone, symphony, phonics' },
        ],
      },
      {
        heading: 'Greek spelling signals',
        body:
          'Greek-origin words have tell-tale spellings that help you recognize them.',
        rules: [
          { rule: 'PH = /f/ sound', example: 'photo, phone, philosophy, phantom' },
          { rule: 'CH = /k/ sound (Greek) not /ch/', example: 'chorus, character, school, chemistry, orchestra' },
          { rule: 'Y = short I sound (Greek)', example: 'myth, gym, system, rhythm, symbol' },
          { rule: 'PS-, PN-, PT- silent P', example: 'psychology, pneumonia, pterodactyl' },
        ],
      },
    ],
    keyWords: [
      { word: 'photograph', breakdown: 'photo (light) + graph (write)', sentence: 'She took a photograph of the sunset.' },
      { word: 'chronology', breakdown: 'chron (time) + logy (study)', sentence: 'The book follows a chronology of events.' },
      { word: 'claustrophobia', breakdown: 'claustro (closed) + phobia (fear)', sentence: 'He has claustrophobia in elevators.' },
      { word: 'microscope', breakdown: 'micro (small) + scope (view)', sentence: 'Use a microscope to see cells.' },
      { word: 'philosophy', breakdown: 'philo (love) + sophy (wisdom)', sentence: 'She studies Greek philosophy.' },
    ],
    tips: [
      {
        title: 'Attack from the inside',
        body:
          'See "thermometer"? Split: THERM (heat) + METER (measure). You now know both meaning AND spelling.',
      },
      {
        title: 'CH is often /k/ in Greek words',
        body:
          'If the CH sounds like K (chorus, orchestra, chemistry, stomach), the word almost certainly comes from Greek — expect Greek spelling rules.',
        mnemonic: 'Greek CH says "K".',
      },
    ],
    pitfalls: [
      '"fotograph" ← Greek PH → photograph',
      '"rythm" ← Greek RH + silent H → rhythm',
      '"sycology" ← silent P → psychology',
    ],
    examFocus:
      '"Word Definition Matching" and "Compound Words" categories rely heavily on Greek root knowledge.',
  },

  // =======================================================================
  // SESSION 10 — LATIN ROOTS
  // =======================================================================
  {
    id: 'l10',
    number: 10,
    title: 'Latin Roots',
    subtitle: 'The DNA of academic English',
    icon: '📜',
    duration: '12 min',
    intro:
      'About 60% of English words have Latin ancestors. A small set of roots unlocks huge vocabulary — and explains why these words spell the way they do.',
    sections: [
      {
        heading: 'Essential Latin roots',
        body: 'Each root generates a whole family of words.',
        rules: [
          { rule: 'AUD = hear', example: 'audio, audience, auditorium, audible' },
          { rule: 'DICT = say / speak', example: 'dictate, predict, contradict, dictionary' },
          { rule: 'PORT = carry', example: 'transport, import, export, portable' },
          { rule: 'SCRIB / SCRIPT = write', example: 'describe, manuscript, subscribe, inscription' },
          { rule: 'SPECT = look / see', example: 'inspect, respect, spectator, perspective' },
          { rule: 'STRUCT = build', example: 'construct, structure, instruct, destruction' },
          { rule: 'VERS / VERT = turn', example: 'reverse, convert, introvert, universe' },
          { rule: 'CRED = believe', example: 'credit, credible, incredible, credential' },
          { rule: 'VID / VIS = see', example: 'video, vision, evidence, visible' },
          { rule: 'BEN / BON = good', example: 'benefit, benevolent, bonus' },
          { rule: 'MAL = bad', example: 'malice, malfunction, malady' },
          { rule: 'PED = foot', example: 'pedal, pedestrian, expedition' },
          { rule: 'MAN / MANU = hand', example: 'manual, manufacture, manuscript' },
          { rule: 'FORM = shape', example: 'reform, transform, uniform, conform' },
          { rule: 'TRACT = pull / drag', example: 'tractor, extract, attract, contract' },
        ],
      },
      {
        heading: 'Why Latin stays visible in spelling',
        body:
          'Latin-origin words often preserve the Latin spelling even when pronunciation changes. That is why "muscle" has a silent C (from musculus), "debt" has a silent B (from debitum), and "sign" has a silent G (from signum). The silent letter is historical DNA.',
      },
    ],
    keyWords: [
      { word: 'manuscript', breakdown: 'manu (hand) + script (write)', sentence: 'She submitted her manuscript to a publisher.' },
      { word: 'audible', breakdown: 'aud (hear) + ible', sentence: 'Her voice was barely audible.' },
      { word: 'invisible', breakdown: 'in (not) + vis (see) + ible', sentence: 'The mistake was invisible at first.' },
      { word: 'incredible', breakdown: 'in (not) + cred (believe) + ible', sentence: 'The view was incredible.' },
      { word: 'construction', breakdown: 'con + struct (build) + ion', sentence: 'Construction starts on Monday.' },
    ],
    tips: [
      {
        title: 'Collect word-families',
        body:
          'When you meet "inspect," also learn: inspector, inspection, respect, respectable, suspect. Eight words for the price of one root.',
      },
      {
        title: 'Silent letter? Think Latin.',
        body:
          'Silent B, C, G, N at the end of words usually signals a Latin ancestor. "Sign" kept its G (from signum). That G reappears in "signal" — now you hear it.',
      },
    ],
    pitfalls: [
      '"incredable" ← Latin CRED + -IBLE → incredible',
      '"manuel" ← MANU (hand) + -AL → manual',
      '"transported" ← PORT (carry) → transport(ed) is fine, just remember the T',
    ],
    examFocus:
      'Latin roots power the "Compound Words" and "Definition Matching" sections heavily.',
  },

  // =======================================================================
  // SESSION 11 — COMPOUND WORDS
  // =======================================================================
  {
    id: 'l11',
    number: 11,
    title: 'Compound Words',
    subtitle: 'Closed, open, or hyphenated?',
    icon: '🧩',
    duration: '10 min',
    intro:
      'A compound word joins two or more words into one meaning. English has three forms: closed (notebook), open (high school), and hyphenated (mother-in-law). Knowing which form to use is a common test category.',
    sections: [
      {
        heading: 'The three forms',
        body: 'Each form has typical patterns.',
        rules: [
          { rule: 'CLOSED — written as one word', example: 'notebook, sunflower, firefighter, keyboard, bedroom, football' },
          { rule: 'OPEN — two separate words', example: 'high school, ice cream, living room, post office, swimming pool' },
          { rule: 'HYPHENATED — joined with a hyphen', example: 'mother-in-law, self-esteem, twenty-one, long-term, well-known' },
        ],
      },
      {
        heading: 'Patterns that help you decide',
        body: 'English is inconsistent, but these trends help.',
        rules: [
          { rule: 'Long-established combos tend to be CLOSED', example: 'newspaper, sunrise, everywhere' },
          { rule: 'Newer / technical combos tend to be OPEN', example: 'web page, data set, user interface' },
          { rule: 'Compound modifiers BEFORE a noun are HYPHENATED', example: 'a well-known author, a two-year-old child' },
          { rule: 'Same words AFTER the noun are not', example: 'the author is well known. The child is two years old.' },
          { rule: 'Self-, ex-, all- usually take a hyphen', example: 'self-control, ex-president, all-inclusive' },
          { rule: 'Numbers 21–99 spelled out take a hyphen', example: 'twenty-one, forty-three, ninety-nine' },
        ],
      },
      {
        heading: 'Common championship compound traps',
        body:
          'These appear often and are frequently misspelled.',
        rules: [
          { rule: 'Straight + forward → straightforward', example: 'No space, no hyphen' },
          { rule: 'Never + the + less → nevertheless', example: 'All closed' },
          { rule: 'Where + as → whereas', example: 'Closed' },
          { rule: 'Wheel + chair → wheelchair', example: 'Closed' },
          { rule: 'Extra + ordinary → extraordinary', example: 'Closed' },
        ],
      },
    ],
    keyWords: [
      { word: 'straightforward', breakdown: 'straight + forward', sentence: 'The instructions are straightforward.' },
      { word: 'nevertheless', breakdown: 'never + the + less', sentence: 'It was hard; nevertheless, she succeeded.' },
      { word: 'extraordinary', breakdown: 'extra + ordinary', sentence: 'She has an extraordinary talent.' },
      { word: 'mother-in-law', breakdown: 'mother - in - law', sentence: 'His mother-in-law visits on weekends.' },
      { word: 'self-control', breakdown: 'self - control', sentence: 'Show self-control in stressful moments.' },
    ],
    tips: [
      {
        title: 'When in doubt, try the dictionary form',
        body:
          'For championship-style words like "whereas, nevertheless, moreover" — these are almost always CLOSED compounds with no space.',
      },
      {
        title: 'Hyphenate compound adjectives before nouns',
        body:
          '"a well-written book" (before noun → hyphen). "The book is well written" (after verb → no hyphen).',
        mnemonic: 'Before the noun = hyphen lockbox.',
      },
    ],
    pitfalls: [
      '"straight forward" ← one word → straightforward',
      '"never the less" ← one word → nevertheless',
      '"all ready" vs "already" — different meanings! "I am all ready" = completely prepared. "I am already here" = by this time.',
    ],
    examFocus:
      'TSB has a dedicated Compound Words category. Expect 4 questions directly on this.',
  },

  // =======================================================================
  // SESSION 12 — LOANWORDS & EXAM STRATEGY
  // =======================================================================
  {
    id: 'l12',
    number: 12,
    title: 'Loanwords & Exam Strategy',
    subtitle: 'French, Italian, Japanese — and how to win test day',
    icon: '🏆',
    duration: '15 min',
    intro:
      'English steals words from everywhere. Loanwords keep their original spelling, so recognizing the language of origin is a superpower. This final session also gives you the test-day strategy that ties everything together.',
    sections: [
      {
        heading: 'French loanwords',
        body:
          'French contributes the "fancy" vocabulary. French endings and spellings stay intact.',
        rules: [
          { rule: '-EAU, -EUR, -ET endings', example: 'bureau, chauffeur, entrepreneur, ballet, bouquet, gourmet' },
          { rule: 'Silent final consonant', example: 'debut, buffet, ballet, rapport, corps' },
          { rule: '-AGE ending sounds "-ahzh"', example: 'camouflage, entourage, sabotage, espionage' },
          { rule: 'QUE ending = /k/', example: 'technique, boutique, unique, antique' },
        ],
      },
      {
        heading: 'Other language clues',
        body:
          'Quick signals that a word came from elsewhere.',
        rules: [
          { rule: 'Greek: PH, CH=/k/, Y=/i/, silent P', example: 'philosophy, chorus, rhythm, psychology' },
          { rule: 'Latin: silent letters, -um, -us, -a endings', example: 'stadium, cactus, data, agenda' },
          { rule: 'Italian: -O, -I endings, double letters', example: 'spaghetti, broccoli, piano, solo' },
          { rule: 'Japanese: -A, -I, -O endings, short syllables', example: 'tsunami, karate, origami, sushi' },
          { rule: 'Spanish / Arabic: unusual J, Q, Z', example: 'mosquito, algebra, coffee, zero' },
        ],
      },
      {
        heading: 'Test-day strategy — the 4-step check',
        body: 'Before you write, run every word through this mental checklist.',
        rules: [
          { rule: '1. SPLIT — prefix + root + suffix', example: 'Does the word break into known parts? (UN + NECESS + ARY)' },
          { rule: '2. LISTEN — stretch every sound', example: 'Any sound with two common spellings? (f vs ph, k vs c vs ch)' },
          { rule: '3. CHECK — any doublers or silent letters?', example: 'Is this a doubling pattern? Any Latin ghost letters?' },
          { rule: '4. COMMIT — write in clear block letters', example: 'In the real exam, only your FINAL written form is judged.' },
        ],
      },
    ],
    keyWords: [
      { word: 'entrepreneur', breakdown: 'entre + preneur (French)', sentence: 'She became a young entrepreneur.' },
      { word: 'rendezvous', breakdown: 'rendez + vous (French)', sentence: 'Meet at the usual rendezvous.' },
      { word: 'technique', breakdown: 'tech + nique (French)', sentence: 'His technique is flawless.' },
      { word: 'spaghetti', breakdown: 'spa·ghet·ti (Italian)', sentence: 'We had spaghetti for dinner.' },
      { word: 'tsunami', breakdown: 'tsu·na·mi (Japanese)', sentence: 'The tsunami warning was lifted.' },
      { word: 'bureaucracy', breakdown: 'bureau (French) + cracy (Greek)', sentence: 'Hybrid word — French + Greek roots.' },
    ],
    tips: [
      {
        title: 'Hear the French accent',
        body:
          'If a word sounds "fancy" or ends with a silent consonant (ballet, bouquet, debut, rapport), it is almost certainly French — keep the silent letters.',
      },
      {
        title: 'Do not over-Americanize',
        body:
          'Do not change "silhouette" to "silowette" or "chauffeur" to "shofer". The original spelling is the correct spelling.',
        mnemonic: 'Keep the accent on the page.',
      },
      {
        title: 'The night-before routine',
        body:
          'Sleep. No cramming. Revise this 12-session list in 30 minutes — one tip per minute — then rest. Memory consolidates during sleep.',
      },
      {
        title: 'On the stage: breathe, then split',
        body:
          'Hear the word. Breathe. Split it mentally. Write. Do not let the clock push you into guessing before splitting.',
      },
    ],
    pitfalls: [
      '"entrepeneur" ← French → entrepreneur',
      '"technic" ← French -QUE → technique',
      '"spagetti" ← Italian double T, double L-like → spaghetti',
    ],
    examFocus:
      'You now have every tool you need. Trust the patterns. Go win.',
  },
];

export const getLessonById = (id: string) => lessons.find((l) => l.id === id);
