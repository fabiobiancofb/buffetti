import en from './en';
import it from './it';

const locales = {
  it,
  en,
} as const;

export default locales;
export type Locales = typeof locales;
