export const normalize = (s: string) => s.trim().toLowerCase();
export const isCorrect = (input: string, answer: string) => normalize(input) === normalize(answer);
