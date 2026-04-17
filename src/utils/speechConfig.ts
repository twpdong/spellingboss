export const speechConfig = {
  lang: 'en-US',
  rate: 0.85,
  pitch: 1.0,
  volume: 1.0,
};

export const preferredVoiceNames = [
  'Google US English',
  'Microsoft Zira',
  'Microsoft Aria',
  'Samantha',
];

export function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  for (const name of preferredVoiceNames) {
    const v = voices.find((x) => x.name.includes(name));
    if (v) return v;
  }
  return voices.find((v) => v.lang.startsWith('en-US')) || voices.find((v) => v.lang.startsWith('en'));
}
