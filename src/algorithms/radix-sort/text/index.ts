import type { Locale } from '@/config/locales';
import { en } from './en';
import { es } from './es';
import type { LessonText } from './lesson';
import { lessonEn } from './lesson-en';
import { lessonEs } from './lesson-es';
import { lessonPtBr } from './lesson-pt-br';
import type { RadixMessages } from './messages';
import { ptBr } from './pt-br';

export type { RadixMessages };

/** The radix sort page's text in one language. */
export const radixMessages = (locale: Locale): RadixMessages => ({ en, 'pt-br': ptBr, es })[locale];

/** The lesson in one language. */
export const lessonFor = (locale: Locale): LessonText =>
  ({ en: lessonEn, 'pt-br': lessonPtBr, es: lessonEs })[locale];
