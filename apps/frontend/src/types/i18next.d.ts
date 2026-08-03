import { type Locales } from '@/locales';
import 'i18next';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: Locales['it'];
  }
}
