import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { RestApiProvider } from '@/pkg/libraries/rest-api';
import { UiProvider } from '@/pkg/libraries/ui';
import { GrowthBookProviderWrapper } from '@/pkg/libraries/growthbook';
import { AnalyticsProvider } from '@/pkg/libraries/analytics';
import { NavbarComponent } from '@/app/widgets/navbar';

import '@/config/styles/globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Library App',
  description: 'Discover amazing books',
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale });

  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <RestApiProvider>
            <UiProvider>
              <GrowthBookProviderWrapper>
                <AnalyticsProvider>
                  <div className='min-h-screen bg-background'>
                    <NavbarComponent />
                    <main className='container mx-auto px-4 py-8'>{children}</main>
                  </div>
                </AnalyticsProvider>
              </GrowthBookProviderWrapper>
            </UiProvider>
          </RestApiProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
