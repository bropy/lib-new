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

  // return
  return (
    <section className='w-full bg-gradient-to-b from-pastel-purple/20 via-pastel-blue/10 to-pastel-teal/20 py-24'>
      <div className='mx-auto max-w-5xl px-8 text-center'>
        <h1 className='text-5xl font-light text-pastel-text-purple sm:text-6xl tracking-wide leading-tight'>
          {t('title')}
        </h1>
        <p className='mt-6 text-xl text-pastel-text-blue/80 font-light leading-relaxed max-w-2xl mx-auto'>
          {t('subtitle')}
        </p>

        <div className='mt-12 flex justify-center'>
          <Button
            size='lg'
            className='bg-pastel-purple text-pastel-text-purple hover:bg-pastel-purple/80 transition-all duration-300 font-medium px-8 py-4 rounded-full text-lg'
          >
            {t('browseCollection')}
          </Button>
        </div>

        <Card className='mt-16 bg-gradient-to-br from-pastel-blue/20 to-pastel-purple/20 border-0 backdrop-blur-sm'>
          <CardBody className='p-8 text-pastel-text-blue/90 text-lg font-light leading-relaxed'>
            {t('discoverText')}
          </CardBody>
        </Card>
      </div>
    </section>
  );
};

export default HeroSection;
