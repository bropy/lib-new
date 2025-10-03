import { getRequestConfig } from 'next-intl/server';
import { routing } from './i18n/routing';

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!routing.locales.includes(locale as any)) {
    // Return default locale if invalid
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../translations/${locale}.json`)).default
  };
});
