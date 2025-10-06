'use client';

import { FC } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@heroui/button';
import { Card, CardBody } from '@heroui/card';
import { useFeature } from '@growthbook/growthbook-react';
import { TITLE_FLAG_KEY } from '@/app/shared/flags';

// component
const HeroSection: FC = () => {
  const t = useTranslations('home');

  const { value: showTitle } = useFeature(TITLE_FLAG_KEY);

  if (!showTitle) {
    return null;
  }

  return (
    <section className='w-full bg-gradient-to-b from-background to-background/50 py-20'>
      <div className='mx-auto max-w-4xl px-6 text-center'>
        <h1 className='text-4xl font-bold text-foreground sm:text-5xl'>
          {t('title')}
        </h1>
        <p className='mt-4 text-lg text-default-600'>{t('subtitle')}</p>

        <div className='mt-8 flex justify-center'>
          <Button size='lg' className='rounded-2xl px-6 shadow-md'>
            {t('browseCollection')}
          </Button>
        </div>

        <Card className='mt-12 rounded-2xl shadow-sm'>
          <CardBody className='p-6 text-default-700'>
            {t('discoverText')}
          </CardBody>
        </Card>
      </div>
    </section>
  );
};

export default HeroSection;
