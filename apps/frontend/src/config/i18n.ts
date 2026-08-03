import dayjs from 'dayjs';
import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import locales from '@/locales';

i18n.on('initialized', (options) => {
  dayjs.locale(options.lng);
});

i18n.on('languageChanged', (lng) => {
  dayjs.locale(lng);
});

i18n
  .use(LanguageDetector)
  // passes i18n down to react-i18next
  .use(initReactI18next)
  .init({
    supportedLngs: ['it', 'en'],
    resources: locales,
    fallbackLng: 'it',
    lng: 'it',
    interpolation: {
      // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
      escapeValue: false,
    },
  });
