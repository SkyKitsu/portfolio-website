import type { Language, LocalizedText } from '@/types/portfolio';

export function tLoc(text: LocalizedText, lang: Language): string {
  return lang === 'id' ? text.id : text.en;
}
