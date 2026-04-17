export const speechConfig = {
  lang: 'en-US',
  rate: 0.85,
  pitch: 1.0,
  volume: 1.0,
};

// Map our accent codes to BCP-47 + preferred browser voice names.
// Used only when MP3 is missing and we must fall back to Web Speech API.
const VOICE_HINTS: Record<string, string[]> = {
  'en-US': ['Google US English', 'Microsoft Zira', 'Microsoft Aria', 'Samantha'],
  'en-GB': ['Google UK English Female', 'Daniel', 'Microsoft Hazel'],
  'en-AU': ['Google Australian English', 'Karen'],
  'en-IN': ['Google Indian English', 'Veena', 'Microsoft Heera'],
};

export function pickVoice(
  voices: SpeechSynthesisVoice[],
  accent?: string,
): SpeechSynthesisVoice | undefined {
  if (accent) {
    const hints = VOICE_HINTS[accent] ?? [];
    for (const name of hints) {
      const v = voices.find((x) => x.name.includes(name));
      if (v) return v;
    }
    const byLang = voices.find((v) => v.lang === accent);
    if (byLang) return byLang;
    const byPrefix = voices.find((v) => v.lang.startsWith(accent.slice(0, 2)));
    if (byPrefix) return byPrefix;
  }
  // No accent hint — use previous default chain
  const defaults = VOICE_HINTS['en-US'];
  for (const name of defaults) {
    const v = voices.find((x) => x.name.includes(name));
    if (v) return v;
  }
  return voices.find((v) => v.lang.startsWith('en-US')) || voices.find((v) => v.lang.startsWith('en'));
}
