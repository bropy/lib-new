'use client';

import { FC } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from '@heroui/react';
import { Globe } from 'lucide-react';

/**
 * Props interface for NavbarComponent
 */
interface INavbarProps {
  readonly className?: string;
}

/**
 * Navigation bar component with language selector and main navigation links
 */
export const NavbarComponent: FC<INavbarProps> = () => {
  const t = useTranslations('navigation');
  const locale = useLocale();

  const handleLanguageChange = (newLocale: string) => {
    // Get the current path without locale
    const currentPath = window.location.pathname;
    const pathWithoutLocale = currentPath.replace(`/${locale}`, '') || '/';
    // Navigate to the new locale
    window.location.href = `/${newLocale}${pathWithoutLocale}`;
  };

  return (
    <Navbar
      maxWidth='xl'
      className='bg-background/60 backdrop-blur-md border-b border-divider'
    >
      <NavbarBrand>
        <Link href='/' className='font-bold text-inherit'>
          📚 Library
        </Link>
      </NavbarBrand>

      <NavbarContent className='hidden sm:flex gap-4' justify='center'>
        <NavbarItem>
          <Link href='/' color='foreground'>
            {t('home')}
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href='/books' color='foreground'>
            {t('books')}
          </Link>
        </NavbarItem>
      </NavbarContent>

      <NavbarContent justify='end'>
        <NavbarItem>
          <Dropdown>
            <DropdownTrigger>
              <Button
                variant='bordered'
                isIconOnly
                size='sm'
                className='min-w-8 w-8 h-8'
              >
                <Globe className='w-4 h-4' />
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              aria-label='Language selection'
              onAction={key => handleLanguageChange(key as string)}
            >
              <DropdownItem key='en'>🇺🇸 English</DropdownItem>
              <DropdownItem key='de'>🇩🇪 Deutsch</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
};
