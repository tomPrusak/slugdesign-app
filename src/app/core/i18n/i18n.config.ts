import i18next from 'i18next';
import HttpBackend from 'i18next-http-backend';

export function initI18n() {
  return i18next.use(HttpBackend).init({
    lng: 'en',
    fallbackLng: 'pl',

    backend: {
      loadPath: '/assets/i18n/{{lng}}.json',
    },
  });
}
