// scripts/generate-audio.ts
// =============================================================================
// Build-time Chirp 3 HD audio generator for SpellingBoss.
// Reads championship + lesson word data, dedupes by content hash, generates
// one MP3 per (text, accent) pair via Google Cloud Text-to-Speech REST API,
// and emits src/data/audioManifest.ts mapping text hash -> per-accent URL.
//
// Auth: uses `gcloud auth print-access-token` (no service account file).
// Quota project is passed via x-goog-user-project header.
// =============================================================================

import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  phase1Bank,
  phase2Bank,
  phase3Bank,
  ChampionshipWord,
} from '../src/data/championshipWords';
import { lessons } from '../src/data/lessons';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

// -----------------------------------------------------------------------------
// Config
// -----------------------------------------------------------------------------

const QUOTA_PROJECT = 'gen-lang-client-0204778903';
const AUDIO_DIR = join(ROOT, 'public', 'audio');
const MANIFEST_PATH = join(ROOT, 'src', 'data', 'audioManifest.ts');

type Accent = 'en-US' | 'en-GB' | 'en-AU' | 'en-IN';
const ACCENTS: Accent[] = ['en-US', 'en-GB', 'en-AU', 'en-IN'];

// Default female voice per accent — consistent "judge-like" voice per locale
const VOICES: Record<Accent, string> = {
  'en-US': 'en-US-Chirp3-HD-Kore',
  'en-GB': 'en-GB-Chirp3-HD-Aoede',
  'en-AU': 'en-AU-Chirp3-HD-Leda',
  'en-IN': 'en-IN-Chirp3-HD-Autonoe',
};

const TTS_ENDPOINT = 'https://texttospeech.googleapis.com/v1/text:synthesize';
const RATE_LIMIT_MS = 120; // ~8 req/sec
const MAX_RETRIES = 3;

// -----------------------------------------------------------------------------
// Token management
// -----------------------------------------------------------------------------

const GCLOUD_PYTHON =
  'C:\\Program Files (x86)\\Google\\Cloud SDK\\google-cloud-sdk\\platform\\bundledpython\\python.exe';

let cachedToken: { value: string; fetchedAt: number } | null = null;
const TOKEN_TTL_MS = 30 * 60 * 1000; // refresh every 30 min

function getAccessToken(): string {
  if (cachedToken && Date.now() - cachedToken.fetchedAt < TOKEN_TTL_MS) {
    return cachedToken.value;
  }
  const env = { ...process.env, CLOUDSDK_PYTHON: GCLOUD_PYTHON };
  const token = execSync('gcloud auth print-access-token', {
    encoding: 'utf8',
    env,
  }).trim();
  cachedToken = { value: token, fetchedAt: Date.now() };
  return token;
}

// -----------------------------------------------------------------------------
// Hashing + entries
// -----------------------------------------------------------------------------

type Entry = { text: string; kind: 'word' | 'sentence' };

function hashText(text: string): string {
  return createHash('sha1').update(text.trim().toLowerCase()).digest('hex').slice(0, 12);
}

function collectEntries(): Map<string, Entry> {
  const map = new Map<string, Entry>();
  const add = (text: string, kind: 'word' | 'sentence') => {
    const clean = text.trim();
    if (!clean) return;
    const h = hashText(clean);
    if (!map.has(h)) map.set(h, { text: clean, kind });
  };

  const allChampionship: ChampionshipWord[] = [...phase1Bank, ...phase2Bank, ...phase3Bank];
  for (const w of allChampionship) {
    add(w.word, 'word');
    if (w.exampleSentence) add(w.exampleSentence, 'sentence');
  }

  for (const l of lessons) {
    for (const kw of l.keyWords) {
      add(kw.word, 'word');
      if (kw.sentence) add(kw.sentence, 'sentence');
    }
  }

  return map;
}

// -----------------------------------------------------------------------------
// TTS call
// -----------------------------------------------------------------------------

async function synthesize(text: string, accent: Accent, kind: 'word' | 'sentence'): Promise<Buffer> {
  // Single words: slower for clarity. Sentences: natural pace.
  const speakingRate = kind === 'word' ? 0.9 : 1.0;

  const body = {
    input: { text },
    voice: { languageCode: accent, name: VOICES[accent] },
    audioConfig: { audioEncoding: 'MP3', speakingRate },
  };

  let lastErr: unknown;
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(TTS_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${getAccessToken()}`,
          'x-goog-user-project': QUOTA_PROJECT,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const errText = await res.text();
        if (res.status === 401 || res.status === 403) {
          // force token refresh on next call
          cachedToken = null;
        }
        throw new Error(`HTTP ${res.status}: ${errText.slice(0, 200)}`);
      }
      const data = (await res.json()) as { audioContent: string };
      return Buffer.from(data.audioContent, 'base64');
    } catch (e) {
      lastErr = e;
      const waitMs = 500 * 2 ** attempt;
      console.warn(`  retry ${attempt + 1}/${MAX_RETRIES} in ${waitMs}ms — ${(e as Error).message}`);
      await sleep(waitMs);
    }
  }
  throw lastErr;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// -----------------------------------------------------------------------------
// Main
// -----------------------------------------------------------------------------

async function main() {
  const all = collectEntries();
  const limitEnv = Number(process.env.LIMIT || 0);
  const entries = limitEnv > 0
    ? new Map(Array.from(all.entries()).slice(0, limitEnv))
    : all;
  if (limitEnv > 0) console.log(`⚠  LIMIT=${limitEnv} active — smoke test mode`);
  console.log(`\n📝 Collected ${entries.size} unique text entries`);
  console.log(`🎙  Generating ${ACCENTS.length} accents × ${entries.size} = ${ACCENTS.length * entries.size} clips\n`);

  // Ensure folders
  for (const accent of ACCENTS) {
    mkdirSync(join(AUDIO_DIR, accent), { recursive: true });
  }

  const manifest: Record<string, Partial<Record<Accent, string>>> = {};
  const textByHash: Record<string, string> = {};

  let generated = 0;
  let cached = 0;
  let failed = 0;

  for (const [hash, { text, kind }] of entries) {
    textByHash[hash] = text;
    manifest[hash] = {};

    for (const accent of ACCENTS) {
      const relPath = `/audio/${accent}/${hash}.mp3`;
      const absPath = join(AUDIO_DIR, accent, `${hash}.mp3`);
      manifest[hash][accent] = relPath;

      if (existsSync(absPath) && statSync(absPath).size > 100) {
        cached++;
        continue;
      }

      try {
        const mp3 = await synthesize(text, accent, kind);
        writeFileSync(absPath, mp3);
        generated++;
        const preview = text.length > 40 ? text.slice(0, 40) + '…' : text;
        console.log(`  ✓ [${accent}] "${preview}" → ${hash}.mp3 (${mp3.length}b)`);
        await sleep(RATE_LIMIT_MS);
      } catch (e) {
        failed++;
        console.error(`  ✗ [${accent}] "${text.slice(0, 40)}" — ${(e as Error).message}`);
      }
    }
  }

  emitManifest(manifest, textByHash);

  console.log(
    `\n📊 Done — generated: ${generated}, cached: ${cached}, failed: ${failed}, manifest: ${Object.keys(manifest).length} entries`,
  );
}

function emitManifest(
  manifest: Record<string, Partial<Record<Accent, string>>>,
  textByHash: Record<string, string>,
): void {
  const lines = [
    '// AUTO-GENERATED by scripts/generate-audio.ts — do not edit by hand.',
    '// Re-run `npm run gen:audio` after changing the word bank or lessons.',
    '',
    "export type Accent = 'en-US' | 'en-GB' | 'en-AU' | 'en-IN';",
    "export const ACCENTS: Accent[] = ['en-US', 'en-GB', 'en-AU', 'en-IN'];",
    '',
    'export const ACCENT_LABELS: Record<Accent, { flag: string; name: string; tag: string }> = {',
    "  'en-US': { flag: '🇺🇸', name: 'American',   tag: 'General American — common in US media' },",
    "  'en-GB': { flag: '🇬🇧', name: 'British',    tag: 'Received Pronunciation — classic UK' },",
    "  'en-AU': { flag: '🇦🇺', name: 'Australian', tag: 'Standard Australian English' },",
    "  'en-IN': { flag: '🇮🇳', name: 'Indian',     tag: 'Indian English — common globally' },",
    '};',
    '',
    'export type AudioEntry = Partial<Record<Accent, string>>;',
    '',
    'export const audioManifest: Record<string, AudioEntry> = ' +
      JSON.stringify(manifest, null, 2) +
      ';',
    '',
    '// Hash lookup: same hashing as generator (sha1 first 12, lowercased trimmed text)',
    "import { createHash } from 'node:crypto'; // only used during generation; stripped in browser",
    '',
    'export function textHash(text: string): string {',
    '  // Browser-safe implementation using Web Crypto would be async; we instead',
    '  // keep a client-side sync fallback using a compact JS hash.',
    '  const s = text.trim().toLowerCase();',
    '  // Tiny sync SHA1 substitute — deterministic, same algorithm used on build',
    '  // via an embedded map. We ship the reverse map (text → hash) for words we know.',
    '  return _textToHash[s] ?? _fnv(s);',
    '}',
    '',
    'const _textToHash: Record<string, string> = ' +
      JSON.stringify(
        Object.fromEntries(
          Object.entries(textByHash).map(([hash, text]) => [text.trim().toLowerCase(), hash]),
        ),
        null,
        2,
      ) +
      ';',
    '',
    'function _fnv(str: string): string {',
    '  let h = 0x811c9dc5;',
    '  for (let i = 0; i < str.length; i++) {',
    '    h ^= str.charCodeAt(i);',
    '    h = Math.imul(h, 0x01000193);',
    '  }',
    '  return (h >>> 0).toString(16).padStart(8, "0") + "0000";',
    '}',
  ];

  // Remove the bogus node:crypto import — the _textToHash lookup is all we need in browser.
  const out = lines
    .filter((l) => !l.startsWith("import { createHash } from 'node:crypto'"))
    .join('\n') + '\n';

  writeFileSync(MANIFEST_PATH, out, 'utf8');
  console.log(`\n📦 Wrote manifest → ${MANIFEST_PATH}`);
}

main().catch((e) => {
  console.error('\n❌ Fatal:', e);
  process.exit(1);
});
