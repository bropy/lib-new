import createMiddleware from 'next-intl/middleware';
import { defaultLocale, locales } from './config/translations/config';

export default createMiddleware({
  locales,
  defaultLocale: defaultLocale,
});

export const config = {
  matcher: ["/", "/(de|en)/:path*"],
};
