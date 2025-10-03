import { getRequestConfig } from 'next-intl/server';
import { routing } from './i18n/routing';

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    // Return default locale if invalid
    locale = routing.defaultLocale;
  }

  return {
    locale: locale as string,
    messages: (await import(`../translations/${locale}.json`)).default,
  };
});
