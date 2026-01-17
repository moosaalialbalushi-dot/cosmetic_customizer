import { Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from './ui/button';

/**
 * Navigation Bar Component
 * Displays site navigation with language switcher
 */

export function Navigation() {
  const { t } = useTranslation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Brand */}
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <span className="font-display text-xl md:text-2xl font-bold text-foreground">
                {t('companyName')}
              </span>
            </a>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link href="/">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                {t('home')}
              </a>
            </Link>
            <Link href="/about">
              <a className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                {t('about')}
              </a>
            </Link>
            <Link href="/b2b/register">
              <a>
                <Button variant="outline" size="sm">
                  {t('b2b.register')}
                </Button>
              </a>
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}
