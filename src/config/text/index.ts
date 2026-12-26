import type { Locale } from '../locales';
import { en } from './en';
import { es } from './es';
import type { Messages } from './messages';
import { ptBr } from './pt-br';

export type { Messages };

/** The frame's text in one language. */
export const messagesFor = (locale: Locale): Messages => ({ en, 'pt-br': ptBr, es })[locale];
