import { getRequestConfig } from 'next-intl/server';
import { locales } from './config/translations/config';
import { notFound } from 'next/navigation';
import { routing } from './i18n/routing';

export default getRequestConfig(async ({ locale }) => {
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    locale = routing.defaultLocale;
  }

  return {
    locale: locale as string,
    messages: (await import(`../translations/${locale}.json`)).default,
  };
});
