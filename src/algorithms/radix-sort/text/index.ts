import type { Locale } from '@/config/locales';
import { en } from './en';
import { es } from './es';
import type { RadixMessages } from './messages';
import { ptBr } from './pt-br';

export type { RadixMessages };

/** The radix sort page's text in one language. */
export const radixMessages = (locale: Locale): RadixMessages => ({ en, 'pt-br': ptBr, es })[locale];
